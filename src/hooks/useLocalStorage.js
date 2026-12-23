import { useState, useEffect } from 'react';

/**
 * Custom hook that syncs React state with localStorage safely.
 * Falls back cleanly to initialValue when storage is unavailable or corrupted.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or sandbox restrictions
    }
  }, [key, value]);

  return [value, setValue];
}
