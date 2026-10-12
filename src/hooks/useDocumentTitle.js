import { useEffect } from 'react';

const DEFAULT_TITLE = typeof document !== 'undefined' ? document.title : 'BigBakeBatter';

/** Sets the tab title for a page ("Cart · BigBakeBatter") and restores the default on leave. */
export function useDocumentTitle(title) {
  useEffect(() => {
    if (!title) return undefined;
    document.title = `${title} · BigBakeBatter`;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);
}
