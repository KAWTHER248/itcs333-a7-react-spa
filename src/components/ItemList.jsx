export default function ItemList({ items, selectedId, onSelect }) {
  if (items.length === 0) {
    return <p>No items yet.</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => onSelect(item.id)}
            aria-pressed={item.id === selectedId}
          >
            {item.name}
          </button>
        </li>
      ))}
    </ul>
  );
}