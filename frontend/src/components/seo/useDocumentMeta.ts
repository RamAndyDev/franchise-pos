import { useEffect } from 'react';

import { APP_DESCRIPTION, APP_NAME } from '../../config/branding';

export function useDocumentMeta(title: string = APP_NAME, description: string = APP_DESCRIPTION) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
  }, [title, description]);
}
