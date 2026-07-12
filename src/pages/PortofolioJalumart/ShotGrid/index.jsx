import ShotCard from "../ShotCard";

export default function ShotGrid({ items, startIndex, wide = false, onOpen }) {
  return (
    <div className={`shot-grid${wide ? " shot-grid-wide" : ""}`}>
      {items.map((item, i) => (
        <ShotCard key={item.id} item={item} index={startIndex + i} onOpen={onOpen} />
      ))}
    </div>
  );
}