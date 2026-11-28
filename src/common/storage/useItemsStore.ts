  import { zustandStorage } from '@/common/storage/storage';
  import { Item, ItemsState } from '@/common/types/types.storage';
  import { create } from 'zustand';
  import { createJSONStorage, persist } from 'zustand/middleware';
  
  const EXPIRY_DURATION = 30 * 60 * 1000;
  
  const useItemsStore = create<ItemsState>()(persist((set, get) => ({
    items: [],
    addItem: (item: Item) => set((state) => {
      const existing = state.items.find((i)=> i.id === item.id)
  
    if(existing) {
      return {
        items: state.items.map((i)=> i.id === item.id ? {...i, quantity: (i.quantity ?? 0) + 1, addedAt: Date.now()} : i)
      }
    }
      return { items: [...state.items, { ...item, quantity: 1, addedAt: Date.now() }] }
    }),
    reduceItem: (id: number) => set((state) => {
        return {
          items: state.items
            .map((i) => i.id === id ? { ...i, quantity: i.quantity! - 1, addedAt: Date.now() } : i)
            .filter((i) => i.quantity! > 0),
        };
      
      }),
    resetItems: () => set({ items: [] }),
    pruneExpired: () => set((state) => {
      const now = Date.now();
    
      const activeItems = state.items.filter((item) => {
        const age = now - (item.addedAt ?? now);
        return age < EXPIRY_DURATION;
      });
    
      if (activeItems.length === state.items.length) return state;
      return { items: activeItems };
    }),
  }),
  
    {
      name: 'cart-items',
    storage: createJSONStorage(() => zustandStorage),
  }));
  
  export default useItemsStore;
  
