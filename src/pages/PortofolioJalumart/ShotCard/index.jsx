export default function ShotCard({ item, index, onOpen }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen(index);
    }
  };

  return (
    <figure
      className="shot-card"
      tabIndex={0}
      role="button"
      onClick={() => onOpen(index)}
      onKeyDown={handleKeyDown}
    >
      <div className="shot-thumb">
        <img src={item.src} alt={item.thumbAlt} loading="lazy" />
      </div>
      <figurecaption>{item.label}</figurecaption>
    </figure>
  );
}