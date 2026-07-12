export default function Lightbox({
  isOpen,
  activeItem,
  currentIndex,
  count,
  nextButtonRef,
  onClose,
  onPrev,
  onNext,
}) {
  return (
    <div
      className={`lightbox${isOpen ? " is-open" : ""}`}
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button type="button" className="lb-close" aria-label="Close" onClick={onClose}>
        &times;
      </button>
      <button
        type="button"
        className="lb-nav lb-prev"
        aria-label="Previous image"
        onClick={onPrev}
      >
        &#8592;
      </button>
      <figure className="lb-stage">
        <img
          className="lb-image"
          src={isOpen && activeItem ? activeItem.src : ""}
          alt={isOpen && activeItem ? activeItem.caption : ""}
        />
        <figcaption className="lb-caption">
          {isOpen && activeItem ? activeItem.caption : ""}
        </figcaption>
        <span className="lb-count">
          {isOpen && activeItem ? `${currentIndex + 1} / ${count}` : ""}
        </span>
      </figure>
      <button
        type="button"
        className="lb-nav lb-next"
        aria-label="Next image"
        ref={nextButtonRef}
        onClick={onNext}
      >
        &#8594;
      </button>
    </div>
  );
}