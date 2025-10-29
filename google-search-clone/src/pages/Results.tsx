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
