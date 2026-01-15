import { Marker } from '../types';

interface MarkerListProps {
  markers: Marker[];
  onDeleteMarker: (id: string) => void;
  onClearAll: () => void;
}

export function MarkerList({ markers, onDeleteMarker, onClearAll }: MarkerListProps) {
  return (
    <div className="marker-list">
      <div className="marker-list-header">
        <h3>Markers ({markers.length})</h3>
        {markers.length > 0 && (
          <button className="clear-all-btn" onClick={onClearAll}>
            Clear All
          </button>
        )}
      </div>
      {markers.length === 0 ? (
        <p className="no-markers">Click on PDF to add markers</p>
      ) : (
        <ul>
          {markers.map((marker) => (
            <li key={marker.id} className="marker-item">
              <span className="marker-info">
                <strong>#{marker.label}</strong> - Page {marker.pageNumber}
                <br />
                <span className="marker-coords">X: {marker.x}, Y: {marker.y}</span>
              </span>
              <button
                className="delete-btn"
                onClick={() => onDeleteMarker(marker.id)}
                title="Delete marker"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
