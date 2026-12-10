export default function Timeline({ items, label, getKey, renderItem }) {
  return (
    <ol className="timeline" aria-label={label}>
      {items.map((item) => (
        <li
          className={`timeline-item ${item.status === "current" ? "is-current" : ""}`}
          key={getKey(item)}
        >
          <span className="timeline-dot" aria-hidden="true" />
          {renderItem(item)}
        </li>
      ))}
    </ol>
  );
}
