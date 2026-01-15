interface CoordinateMarkerProps {
  x: number;
  y: number;
  label: number;
  scale: number;
  pageHeight: number;
}

export function CoordinateMarker({ x, y, label, scale, pageHeight }: CoordinateMarkerProps) {
  // Convert Y from bottom-origin (PDF) to top-origin (CSS)
  const topPosition = (pageHeight - y) * scale;

  return (
    <div
      className="coordinate-marker"
      style={{
        left: x * scale,
        top: topPosition,
      }}
    >
      <div className="marker-pin"></div>
      <div className="marker-label">{label}</div>
    </div>
  );
}
