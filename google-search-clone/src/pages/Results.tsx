import { useSearchStore } from "../store/searchStore";
import SearchResult from "../components/SearchResult";

const mockResults = [
  {
    title: "React – A JavaScript library for building user interfaces",
    url: "https://react.dev",
    snippet: "React makes it painless to create interactive UIs.",
  },
  {
    title: "Vite | Next Generation Frontend Tooling",
    url: "https://vitejs.dev",
    snippet: "Vite is a fast development build tool for modern web projects.",
  },
];
//Since you don’t have a real API connected yet, this array acts as fake search results — just example data you can use to test your layout.

export default function Results() {
  const query = useSearchStore((state) => state.query);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-4">Search results for: "{query}"</h2>
      {mockResults.map((r, i) => (
        <SearchResult key={i} {...r} />
      ))}
    </div>
  );
}
//setQuery(input) saves it,then the app navigates to results
//n this page shows "search results for:your search term"
