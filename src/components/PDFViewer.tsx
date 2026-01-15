import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { Marker, CoordinateInfo } from '../types';
import { CoordinateMarker } from './CoordinateMarker';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

interface PDFViewerProps {
  file: File;
  currentPage: number;
  scale: number;
  markers: Marker[];
  onLoadSuccess: (numPages: number) => void;
  onAddMarker: (coords: CoordinateInfo) => void;
}

interface TooltipState {
  x: number;
  y: number;
  screenX: number;
  screenY: number;
}

export function PDFViewer({
  file,
  currentPage,
  scale,
  markers,
  onLoadSuccess,
  onAddMarker,
}: PDFViewerProps) {
  const [pageHeight, setPageHeight] = useState(0);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round((e.clientX - rect.left) / scale);
    // Y starts from bottom (PDF coordinate system)
    const pHeight = rect.height / scale;
    const y = Math.round(pHeight - (e.clientY - rect.top) / scale);
    // Screen position relative to page container
    const screenX = e.clientX - rect.left;
    const screenY = e.clientY - rect.top;
    setTooltip({ x, y, screenX, screenY });
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round((e.clientX - rect.left) / scale);
    // Y starts from bottom (PDF coordinate system)
    const pageHeight = rect.height / scale;
    const y = Math.round(pageHeight - (e.clientY - rect.top) / scale);
    onAddMarker({ pageNumber: currentPage, x, y });
  };

  const pageMarkers = markers.filter((m) => m.pageNumber === currentPage);

  return (
    <div className="pdf-viewer">
      <Document
        file={file}
        onLoadSuccess={({ numPages }) => onLoadSuccess(numPages)}
        loading={<div className="loading">Loading PDF...</div>}
        error={<div className="error">Failed to load PDF</div>}
      >
        <div
          className="page-container"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleClick}
        >
          <Page
            pageNumber={currentPage}
            scale={scale}
            renderTextLayer={false}
            renderAnnotationLayer={false}
            onRenderSuccess={(page) => setPageHeight(page.height / scale)}
          />
          {pageMarkers.map((marker) => (
            <CoordinateMarker
              key={marker.id}
              x={marker.x}
              y={marker.y}
              label={marker.label}
              scale={scale}
              pageHeight={pageHeight}
            />
          ))}
          {tooltip && (
            <div
              className="coordinate-tooltip"
              style={{
                left: tooltip.screenX + 15,
                top: tooltip.screenY + 15,
              }}
            >
              X: {tooltip.x}, Y: {tooltip.y}
            </div>
          )}
        </div>
      </Document>
    </div>
  );
}
