import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCart = create(
  persist(
    (set, get) => ({
      items: [],
      add: (p, qty = 1) => {
        const items = [...get().items];
        const i = items.findIndex((x) => x._id === p._id);
        if (i >= 0) items[i].qty += qty;
        else items.push({ ...p, qty });
        set({ items });
      },
      remove: (id) => set({ items: get().items.filter((i) => i._id !== id) }),
      updateQty: (id, qty) =>
        set({
          items: get().items.map((i) =>
            i._id === id ? { ...i, qty: Math.max(1, qty) } : i
          ),
        }),
      clear: () => set({ items: [] }),
      subtotal: () => get().items.reduce((s, i) => s + i.price * i.qty, 0),
    }),
    { name: "cart" }
  )
);
