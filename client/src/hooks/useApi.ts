// ============================================
// useApi
//
// Responsible for a small, dependency-free data-fetching pattern:
// loading / error / data state around any async fetcher function,
// with a `refetch` escape hatch for post-mutation refreshes.
//
// Future improvements:
// - Replace with React Query once caching/invalidation gets complex
// ============================================

import { useCallback, useEffect, useState } from 'react';

export function useApi<T>(fetcher: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    fetcher()
      .then((result) => setData(result))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, refetch: load };
}
