'use client';

import { createContext, useContext } from 'react';

export const BlogCitationsContext = createContext({
  citationMap: {},
  openReference: () => {},
});

export function useBlogCitations() {
  return useContext(BlogCitationsContext);
}
