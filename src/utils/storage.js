import { createJSONStorage } from 'zustand/middleware';

/**
 * localStorage for zustand `persist` that never throws: private mode, quota
 * errors or corrupted JSON just behave like "nothing stored".
 */
export const safeJSONStorage = createJSONStorage(() => ({
  getItem: (key) => {
    try {
      const value = localStorage.getItem(key);
      if (value != null) JSON.parse(value);
      return value;
    } catch {
      return null;
    }
  },
  setItem: (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* storage full or unavailable — keep working in memory */
    }
  },
  removeItem: (key) => {
    try {
      localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  },
}));
