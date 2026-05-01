import { useRef } from "react";

export default function UploadSection({
  labels,
  onFileSelect,
  onAnalyze,
  loading,
  previewUrl,
  selectedFile,
  error
}) {
  const inputRef = useRef(null);

  return (
    <div className="upload-wrapper">
      <div className="upload-card">

        {/* ICON */}
        <div className="upload-icon">☁️</div>

        <h2>{labels.uploadTitle}</h2>
        <p>{labels.uploadDesc}</p>

        {/* PREVIEW */}
        {previewUrl && (
          <div className="preview-container">
            <img
              src={previewUrl}
              alt="preview"
              className="preview-img"
            />
          </div>
        )}

        {/* FILE INPUT */}
        <input
          type="file"
          ref={inputRef}
          hidden
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files[0];
            if (!file) return;

            if (!file.type.startsWith("image/")) {
              alert("Please upload an image file");
              return;
            }

            onFileSelect(file);
          }}
        />

        {/* BUTTONS STACKED */}
        <div className="upload-actions">

          <button
            className="choose-btn"
            onClick={() => inputRef.current.click()}
          >
            ↑ {labels.chooseImage}
          </button>

          <small>{labels.fileInfo}</small>

          {error && (
            <p className="error-text">{error}</p>
          )}

          <button
            className="analyze-btn"
            onClick={onAnalyze}
            disabled={!selectedFile || loading}
          >
            {loading ? labels.analyzing : labels.analyze}
          </button>

        </div>

      </div>
    </div>
  );
}