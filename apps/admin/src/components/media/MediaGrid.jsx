import { useEffect, useRef, useState } from "react";
import { Trash2, FileVideo, Clock3, HardDrive } from "lucide-react";

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDuration(seconds) {
  if (!Number.isFinite(seconds)) return "--:--";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds,
  ).padStart(2, "0")}`;
}

function MediaCard({ file, onRemove }) {
  const videoRef = useRef(null);

  const [duration, setDuration] = useState(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;

    if (!videoElement) return;

    const objectUrl = URL.createObjectURL(file);

    videoElement.src = objectUrl;

    return () => {
      videoElement.pause();
      videoElement.removeAttribute("src");
      videoElement.load();

      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  return (
    <article className="media-card">
      <div className="media-card__preview">
        {!hasError ? (
          <video
            ref={videoRef}
            preload="metadata"
            controls
            playsInline
            onLoadedMetadata={(event) => {
              setDuration(event.currentTarget.duration);
            }}
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="media-card__placeholder">
            <FileVideo size={36} />
            <span>Prévia indisponível</span>
          </div>
        )}
      </div>

      <div className="media-card__content">
        <h3 title={file.name}>{file.name}</h3>

        <div className="media-card__details">
          <span>
            <HardDrive size={14} />
            {formatFileSize(file.size)}
          </span>

          <span>
            <Clock3 size={14} />
            {duration === null ? "--:--" : formatDuration(duration)}
          </span>
        </div>

        <button
          type="button"
          className="media-card__remove"
          onClick={onRemove}
          aria-label={`Remover ${file.name}`}
        >
          <Trash2 size={16} />
          Remover vídeo
        </button>
      </div>
    </article>
  );
}

function MediaGrid({ files = [], onRemove }) {
  return (
    <section className="media-grid">
      <header className="media-grid__header">
        <div>
          <h2>Vídeos selecionados</h2>
          <p>Gerencie os arquivos adicionados à biblioteca.</p>
        </div>

        <span className="media-grid__count">
          {files.length} {files.length === 1 ? "vídeo" : "vídeos"}
        </span>
      </header>

      {files.length === 0 ? (
        <div className="media-grid__empty">
          <FileVideo size={32} />
          <h3>Nenhum vídeo adicionado</h3>
          <p>Selecione um arquivo para começar sua biblioteca.</p>
        </div>
      ) : (
        <div className="media-grid__items">
          {files.map((file, index) => (
            <MediaCard
              key={`${file.name}-${file.lastModified}-${index}`}
              file={file}
              onRemove={() => onRemove?.(file)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default MediaGrid;
