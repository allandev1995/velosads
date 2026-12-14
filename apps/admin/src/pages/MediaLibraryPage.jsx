import { useState } from "react";

import MediaUpload from "../components/media/MediaUpload.jsx";
import MediaGrid from "../components/media/MediaGrid.jsx";

function MediaLibraryPage() {
  const [files, setFiles] = useState([]);

  function handleFilesSelected(selectedFiles) {
    setFiles((currentFiles) => {
      const newFiles = selectedFiles.filter((newFile) => {
        return !currentFiles.some(
          (currentFile) =>
            currentFile.name === newFile.name &&
            currentFile.size === newFile.size &&
            currentFile.lastModified === newFile.lastModified,
        );
      });

      return [...currentFiles, ...newFiles];
    });
  }

  function handleRemoveFile(fileToRemove) {
    setFiles((currentFiles) =>
      currentFiles.filter((file) => file !== fileToRemove),
    );
  }

  return (
    <main className="media-library">
      <header className="media-library__header">
        <div>
          <span className="media-library__eyebrow">
            GERENCIAMENTO DE CONTEÚDO
          </span>

          <h1>Biblioteca de mídia</h1>

          <p>
            Organize, visualize e gerencie os vídeos utilizados nas suas
            campanhas publicitárias.
          </p>
        </div>
      </header>

      <MediaUpload onFilesSelected={handleFilesSelected} />

      <MediaGrid files={files} onRemove={handleRemoveFile} />
    </main>
  );
}

export default MediaLibraryPage;
