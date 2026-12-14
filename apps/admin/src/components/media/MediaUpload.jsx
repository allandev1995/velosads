import { useRef, useState } from "react";
import { UploadCloud, FileVideo, AlertCircle } from "lucide-react";

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100 MB

function MediaUpload({ onFilesSelected }) {
  const inputRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState([]);

  function validateFiles(fileList) {
    const files = Array.from(fileList);
    const validFiles = [];
    const validationErrors = [];

    files.forEach((file) => {
      const isMp4 = file.name.toLowerCase().endsWith(".mp4");

      if (!isMp4) {
        validationErrors.push(
          `${file.name}: formato inválido. Selecione um vídeo MP4.`,
        );
        return;
      }

      if (file.size === 0) {
        validationErrors.push(`${file.name}: arquivo vazio.`);
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        validationErrors.push(
          `${file.name}: o tamanho máximo permitido é 100 MB.`,
        );
        return;
      }

      validFiles.push(file);
    });

    setErrors(validationErrors);

    if (validFiles.length > 0) {
      onFilesSelected?.(validFiles);
    }
  }

  function handleInputChange(event) {
    validateFiles(event.target.files);
    event.target.value = "";
  }

  function handleDragOver(event) {
    event.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(event) {
    event.preventDefault();
    setIsDragging(false);
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);

    validateFiles(event.dataTransfer.files);
  }

  return (
    <section className="media-upload">
      <input
        ref={inputRef}
        className="media-upload__input"
        type="file"
        accept="video/mp4,.mp4"
        multiple
        onChange={handleInputChange}
        hidden
      />

      <div
        className={`media-upload__dropzone ${
          isDragging ? "media-upload__dropzone--active" : ""
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="media-upload__icon">
          <UploadCloud size={32} />
        </div>

        <h3>Adicione seus vídeos</h3>

        <p>
          Arraste os arquivos até aqui ou selecione vídeos diretamente do seu
          computador.
        </p>

        <button
          type="button"
          className="media-upload__button"
          onClick={() => inputRef.current?.click()}
        >
          <FileVideo size={18} />
          Selecionar vídeos
        </button>

        <span className="media-upload__hint">
          Formato MP4 · Até 100 MB por arquivo
        </span>
      </div>

      {errors.length > 0 && (
        <div className="media-upload__errors" role="alert">
          {errors.map((error, index) => (
            <p key={`${error}-${index}`}>
              <AlertCircle size={16} />
              {error}
            </p>
          ))}
        </div>
      )}
    </section>
  );
}

export default MediaUpload;
