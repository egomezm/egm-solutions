import { useEffect, useState } from 'react';
import type { Localized } from '../api/content';
import { getLoadedContent, loadContent, type ContentFile, type ContentFiles } from '../api/content';
import { useI18n } from './useI18n';

export interface ContentState<T> {
  data: T | undefined;
  loading: boolean;
  error: boolean;
}

/** Loads a static JSON content file and returns the slice for the active language. */
export function useContent<F extends ContentFile>(file: F): ContentState<ContentFiles[F]> {
  const { lang } = useI18n();
  const [result, setResult] = useState<{
    file: F;
    data: Localized<ContentFiles[F]> | undefined;
  } | null>(() => {
    const cached = getLoadedContent(file);
    return cached ? { file, data: cached } : null;
  });

  useEffect(() => {
    let live = true;
    loadContent(file).then(
      (data) => live && setResult({ file, data }),
      () => live && setResult({ file, data: undefined }),
    );
    return () => {
      live = false;
    };
  }, [file]);

  const current = result?.file === file ? result : null;
  return {
    data: current?.data?.[lang],
    loading: !current,
    error: !!current && !current.data,
  };
}
