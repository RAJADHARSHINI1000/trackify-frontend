import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';

export default function useResource(path, enabled) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    if (!enabled) { setItems([]); return; }
    setLoading(true);
    try { setItems(await api(path)); setError(''); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, [path, enabled]);

  useEffect(() => { reload(); }, [reload]);

  const create = async body => { const r = await api(path, { method: 'POST', body }); await reload(); return r; };
  const update = async (id, body) => { const r = await api(`${path}/${id}`, { method: 'PUT', body }); await reload(); return r; };
  const remove = async id => { await api(`${path}/${id}`, { method: 'DELETE' }); await reload(); };

  return { items, loading, error, reload, create, update, remove };
}