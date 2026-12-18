import { useCallback, useEffect, useRef, useState } from 'react';

export function useClipboard(resetDelayMs = 2400) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        clearTimer();
        timerRef.current = window.setTimeout(() => {
          setCopied(false);
          timerRef.current = null;
        }, resetDelayMs);
        return true;
      } catch {
        setCopied(false);
        return false;
      }
    },
    [clearTimer, resetDelayMs]
  );

  useEffect(() => clearTimer, [clearTimer]);

  return { copied, copy };
}
