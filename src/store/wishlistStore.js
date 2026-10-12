import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { safeJSONStorage } from '../utils/storage';

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      ids: [],

      toggle: (productId) => {
        set((state) => ({
          ids: state.ids.includes(productId)
            ? state.ids.filter((id) => id !== productId)
            : [...state.ids, productId],
        }));
        return get().ids.includes(productId);
      },

      isWished: (productId) => get().ids.includes(productId),
      count: () => get().ids.length,
    }),
    {
      name: 'bbb_wishlist_v1',
      version: 1,
      storage: safeJSONStorage,
      partialize: (state) => ({ ids: state.ids }),
      merge: (persisted, current) => {
        const ids = Array.isArray(persisted?.ids) ? persisted.ids.filter((id) => typeof id === 'string' && id) : [];
        return { ...current, ids: [...new Set(ids)] };
      },
    }
  )
);
