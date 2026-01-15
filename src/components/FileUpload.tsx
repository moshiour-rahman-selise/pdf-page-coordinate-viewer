interface FileUploadProps {
  onFileSelect: (file: File) => void;
  currentFile: File | null;
}

export function FileUpload({ onFileSelect, currentFile }: FileUploadProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      onFileSelect(file);
    }
  };

  return (
    <div className="file-upload">
      <label className="file-upload-label">
        <input
          type="file"
          accept="application/pdf"
          onChange={handleChange}
          className="file-input"
        />
        <span className="file-button">Choose PDF</span>
      </label>
      {currentFile && (
        <span className="file-name">{currentFile.name}</span>
      )}
    </div>
  );
}
