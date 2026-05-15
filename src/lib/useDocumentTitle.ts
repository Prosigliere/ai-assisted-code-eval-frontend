import { useEffect } from 'react';

const SITE_NAME = 'AI Assisted Code Eval';

/** Sets the document title while mounted and restores it on unmount. */
export function useDocumentTitle(title: string | undefined | null) {
  useEffect(() => {
    if (!title) return;
    const previous = document.title;
    document.title = `${title} · ${SITE_NAME}`;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
