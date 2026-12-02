import { useEffect, useRef } from "react";
import "./VideoModal.css";

function VideoModal({ videoId, title, open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) {
      dialog.showModal();
    }
  }, [open]);

  function handleBackdropClick(event) {
    if (event.target === dialogRef.current) {
      dialogRef.current.close();
    }
  }

  return (
    <dialog
      className="video-modal"
      ref={dialogRef}
      aria-label={`Відео ${title}`}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="video-box">
        <form method="dialog">
          <button className="video-close" aria-label="Закрити відео">
            ×
          </button>
        </form>
        <div className="video-frame">
          {open && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
              title={title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>
          )}
        </div>
      </div>
    </dialog>
  );
}

export default VideoModal;
