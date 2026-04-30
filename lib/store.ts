import { Business } from '@/types/business';
import { businesses as seed } from './data';

let store: Business[] = [...seed];

export const businessStore = {
  list: () => store,
  get: (id: string) => store.find((b) => b.id === id),
  add: (payload: Omit<Business, 'id'>) => {
    const item: Business = { id: crypto.randomUUID(), ...payload };
    store = [item, ...store];
    return item;
  },
  update: (id: string, payload: Partial<Omit<Business, 'id'>>) => {
    const idx = store.findIndex((b) => b.id === id);
    if (idx === -1) return null;
    store[idx] = { ...store[idx], ...payload };
    return store[idx];
  },
  remove: (id: string) => {
    const exists = store.some((b) => b.id === id);
    store = store.filter((b) => b.id !== id);
    return exists;
  }
};
