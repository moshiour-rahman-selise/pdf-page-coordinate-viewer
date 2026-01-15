import { useState } from 'react';
import { Marker, CoordinateInfo } from '../types';
import { FileUpload } from './FileUpload';
import { PDFViewer } from './PDFViewer';
import { PageNavigation } from './PageNavigation';
import { MarkerList } from './MarkerList';

export function App() {
  const [file, setFile] = useState<File | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [scale, setScale] = useState(1);
  const [markers, setMarkers] = useState<Marker[]>([]);
  const [nextLabel, setNextLabel] = useState(1);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setCurrentPage(1);
    setMarkers([]);
    setNextLabel(1);
  };

  const handleAddMarker = (coords: CoordinateInfo) => {
    const newMarker: Marker = {
      id: crypto.randomUUID(),
      pageNumber: coords.pageNumber,
      x: coords.x,
      y: coords.y,
      label: nextLabel,
    };
    setMarkers((prev) => [...prev, newMarker]);
    setNextLabel((prev) => prev + 1);
  };

  const handleDeleteMarker = (id: string) => {
    setMarkers((prev) => prev.filter((m) => m.id !== id));
  };

  const handleClearAll = () => {
    setMarkers([]);
    setNextLabel(1);
  };

  return (
    <div className="app">
      <header className="toolbar">
        <div className="toolbar-left">
          <h1>PDF Coordinate Viewer</h1>
          <FileUpload onFileSelect={handleFileSelect} currentFile={file} />
        </div>
        {file && (
          <PageNavigation
            currentPage={currentPage}
            numPages={numPages}
            scale={scale}
            onPageChange={setCurrentPage}
            onScaleChange={setScale}
          />
        )}
      </header>

      <main className="main">
        <div className="viewer-area">
          {file ? (
            <PDFViewer
              file={file}
              currentPage={currentPage}
              scale={scale}
              markers={markers}
              onLoadSuccess={setNumPages}
              onAddMarker={handleAddMarker}
            />
          ) : (
            <div className="no-file">
              <p>Select a PDF file to get started</p>
            </div>
          )}
        </div>

        <aside className="sidebar">
          <MarkerList
            markers={markers}
            onDeleteMarker={handleDeleteMarker}
            onClearAll={handleClearAll}
          />
        </aside>
      </main>
    </div>
  );
}
