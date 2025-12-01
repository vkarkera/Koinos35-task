import React, { createContext, useCallback, useContext, useState } from 'react';

const DataContext = createContext();


export function DataProvider({ children }) {
  const [items, setItems] = useState([]);

  // fetchItems now supports { signal, q, page, limit }
  const fetchItems = useCallback(async ({ signal, q, page, limit } = {}) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (limit) params.set('limit', limit);
    if (page) params.set('page', page);
    const url = '/api/items' + (params.toString() ? `?${params.toString()}` : '');
    const res = await fetch(url, { signal });
    if (!res.ok) throw res;
    const json = await res.json();
    if (!signal?.aborted) {
      setItems(json);
    }
  }, []);

  return (
    <DataContext.Provider value={{ items, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);