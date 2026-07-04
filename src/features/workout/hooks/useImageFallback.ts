import { useCallback, useState } from "react";

interface UseImageFallbackResult {
  hasError: boolean;
  handleError: () => void;
}

/**
 * وقتی src خالی است یا لود تصویر شکست می‌خورد، hasError=true می‌شود
 * و کامپوننت مصرف‌کننده می‌تواند یک fallback بصری نشان دهد.
 */
export function useImageFallback(src?: string): UseImageFallbackResult {
  const [hasError, setHasError] = useState<boolean>(!src);
  const handleError = useCallback(() => setHasError(true), []);
  return { hasError, handleError };
}
