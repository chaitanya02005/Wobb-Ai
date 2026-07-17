/** Persisted list of saved influencer profiles — survives hard refresh via localStorage. */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Platform } from "@/types";

export interface ListItem {
  username: string;
  fullname: string;
  picture: string;
  platform: Platform;
  followers: number;
  is_verified: boolean;
}

interface ListState {
  items: Record<string, ListItem>;
  addToList: (item: ListItem) => void;
  removeFromList: (username: string) => void;
  clearList: () => void;
}

export const useListStore = create<ListState>()(
  persist(
    (set) => ({
      items: {},
      addToList: (item) =>
        set((state) => ({
          items: { ...state.items, [item.username]: item },
        })),
      removeFromList: (username) =>
        set((state) => {
          const { [username]: _, ...rest } = state.items;
          return { items: rest };
        }),
      clearList: () => set({ items: {} }),
    }),
    { name: "wobb-my-list" }
  )
);

/** Typed selector: check if a username is already in the list */
export function useIsInList(username: string): boolean {
  return useListStore((s) => username in s.items);
}

/**
 * Typed selector: returns the raw items Record.
 * Consumers should derive arrays from this using useMemo.
 */
export function useListItemsRecord(): Record<string, ListItem> {
  return useListStore((s) => s.items);
}

/** Typed selector: count of items in the list */
export function useListCount(): number {
  return useListStore((s) => Object.keys(s.items).length);
}
