
// Items.js: Main item list page with search, pagination, virtualization, and polish
import React, { useEffect, useState } from 'react';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';
import { FixedSizeList as List } from 'react-window';
import './Items.css';


function Items() {
  const { items, fetchItems } = useData();
  const [page, setPage] = useState(1); // Current page
  const [q, setQ] = useState(''); // Search query
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state
  const limit = 10; // Items per page

  // Fetch items when search/page changes
  useEffect(() => {
    setLoading(true);
    setError(null);
    const ac = new AbortController();
    fetchItems({ signal: ac.signal, q, page, limit })
      .catch(err => {
        if (err.name === 'AbortError') return;
        setError('Could not load items. Please try again.');
        console.error(err);
      })
      .finally(() => setLoading(false));
    return () => ac.abort();
  }, [fetchItems, q, page]);

  // Virtualized row renderer for react-window
  const Row = ({ index, style }) => {
    const item = items[index];
    return (
      <div style={style}>
        <Link to={'/items/' + item.id}>{item.name}</Link>
      </div>
    );
  };

  // Determine if "Next" should be disabled (if less than limit items returned)
  const isLastPage = items.length < limit;

  return (
    <div className="items-container">
      {/* Page title, accessible for screen readers */}
      <div className="items-header" tabIndex={0}>Items</div>

      {/* Search input with accessible label */}
      <input
        className="items-search"
        aria-label="Search items"
        placeholder="Search..."
        value={q}
        onChange={e => { setQ(e.target.value); setPage(1); }}
      />

      {/* Error message if fetch fails */}
      {error && <div style={{ color: '#c00', marginBottom: 16 }}>{error}</div>}

      {/* Loading skeletons while fetching */}
      {loading ? (
        <div>
          {Array.from({ length: 5 }).map((_, i) => (
            <div className="skeleton" key={i} aria-hidden="true" />
          ))}
        </div>
      ) : items.length === 0 ? (
        // No results found message
        <div style={{ color: '#888', fontSize: '1.1rem', margin: '32px 0' }}>
          No items found. Try a different search!
        </div>
      ) : (
        // Virtualized list of items
        <List
          className="items-list"
          height={220}
          itemCount={items.length}
          itemSize={44}
          width={"100%"}
        >
          {Row}
        </List>
      )}

      {/* Pagination controls, accessible and responsive */}
      <div className="items-pagination" role="navigation" aria-label="Pagination">
        <button
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1 || loading}
          aria-label="Previous page"
        >
          Prev
        </button>
        <span>Page {page}</span>
        <button
          onClick={() => setPage(p => p + 1)}
          disabled={isLastPage || loading}
          aria-label="Next page"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Items;