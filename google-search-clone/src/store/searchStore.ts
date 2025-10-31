import { create } from "zustand";
//You’re importing the create function from the Zustand library
interface SearchState {
  query: string;
  setQuery: (query: string) => void;
}
//query is the string that stores the current search text
//setquery is the function which updates the query value
export const useSearchStore = create<SearchState>((set) => ({
  query: "",
  setQuery: (query) => set({ query }),
}));
//Uses your SearchState interface for type safety (so TypeScript knows what’s inside your store).git