import { useEffect } from 'react';

interface ShortcutOptions {
  key: string;
  metaOrCtrl?: boolean;
  onTrigger: () => void;
}

export function useKeyboardShortcut({
  key,
  metaOrCtrl = false,
  onTrigger,
}: ShortcutOptions): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const modifierMatches = metaOrCtrl ? event.metaKey || event.ctrlKey : true;
      if (modifierMatches && event.key.toLowerCase() === key.toLowerCase()) {
        event.preventDefault();
        onTrigger();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [key, metaOrCtrl, onTrigger]);
}
