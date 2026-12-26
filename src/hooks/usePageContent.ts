"use client";

import { useCallback, useEffect, useState } from "react";
import { ContentItem, getContent } from "@/types/content";

/**
 * Text that admins can edit for a page. Pages render their built-in copy
 * straight away and pick up edited copy when it arrives, so a slow or failed
 * request never blocks the page.
 */
export function usePageContent(page: string) {
  const [content, setContent] = useState<ContentItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/content")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !Array.isArray(data?.content)) return;
        setContent(
          data.content.filter((item: ContentItem) => item.page === page),
        );
      })
      .catch(() => {
        // Built-in copy stays on screen.
      });
    return () => {
      cancelled = true;
    };
  }, [page]);

  return useCallback(
    (section: string, label: string, fallback: string) =>
      getContent(content, section, label, "text", fallback),
    [content],
  );
}
