import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();

    if (!trimmed) {
      setError('Name is required.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await onAdd({ name: trimmed });
      setName('');
    } catch {
      setError('Could not save the item. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="item-name">Name</label>{' '}
      <input
        id="item-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />{' '}
      <button type="submit" disabled={submitting}>
        Add item
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}