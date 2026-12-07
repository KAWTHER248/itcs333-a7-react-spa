export default function ItemDetail({ item, onClose }) {
  return (
    <section aria-label="Item details">
      <h2>Details</h2>
      <p>ID: {item.id}</p>
      <p>Item: {item.name}</p>
      <p>Price: ${item.price}</p>
      <button type="button" onClick={onClose}>
        Back
      </button>
    </section>
  );
}