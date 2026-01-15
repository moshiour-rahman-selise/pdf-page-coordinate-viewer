interface PageNavigationProps {
  currentPage: number;
  numPages: number;
  scale: number;
  onPageChange: (page: number) => void;
  onScaleChange: (scale: number) => void;
}

export function PageNavigation({
  currentPage,
  numPages,
  scale,
  onPageChange,
  onScaleChange,
}: PageNavigationProps) {
  return (
    <div className="page-navigation">
      <div className="page-controls">
        <button
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          ← Prev
        </button>
        <span className="page-info">
          Page {currentPage} of {numPages}
        </span>
        <button
          disabled={currentPage >= numPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next →
        </button>
      </div>
      <div className="zoom-controls">
        <button
          disabled={scale <= 0.5}
          onClick={() => onScaleChange(Math.max(0.5, scale - 0.25))}
        >
          −
        </button>
        <span className="scale-info">{Math.round(scale * 100)}%</span>
        <button
          disabled={scale >= 3}
          onClick={() => onScaleChange(Math.min(3, scale + 0.25))}
        >
          +
        </button>
      </div>
    </div>
  );
}
