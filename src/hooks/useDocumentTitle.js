import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    const prev = document.title;
    document.title = title
      ? `${title} | Landora Estates`
      : 'Landora Estates — Discover Your Land. Build Your Future.';
    return () => {
      document.title = prev;
    };
  }, [title]);
}
