// ITCS333 A7 starter — root component.
// Build your app here (or split into components in src/components/).
// The API base is /api/items (mocked in tests and in dev via src/mocks).

import { useEffect, useState } from 'react';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

const API = '/api/items';

export default function App() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading'); // 'loading' | 'error' | 'ready'
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(API);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!cancelled) {
          setItems(data);
          setStatus('ready');
        }
      } catch {
        if (!cancelled) setStatus('error');
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleAdd(newItem) {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const created = await res.json();
    setItems((prev) => [...prev, created]);
  }

  const selectedItem = items.find((i) => i.id === selectedId);

  return (
    <div>
      <h1>Items</h1>

      {status === 'loading' && <p role="status">Loading...</p>}
      {status === 'error' && <p role="alert">Something went wrong while fetching the items.</p>}

      {status === 'ready' && (
        <>
          <ItemList items={items} selectedId={selectedId} onSelect={setSelectedId} />
          {selectedItem && (
            <ItemDetail item={selectedItem} onClose={() => setSelectedId(null)} />
          )}
          <h2>New item</h2>
          <AddItemForm onAdd={handleAdd} />
        </>
      )}
    </div>
  );
}
