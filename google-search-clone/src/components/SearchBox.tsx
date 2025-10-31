import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSearchStore } from "../store/searchStore";
//a custom hook that manages global search state.

export default function SearchBox() {
  const [input, setInput] = useState("");
  const setQuery = useSearchStore((state) => state.setQuery);
  //gets the setQuery function from your global store to save the search query globally.
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(input);
    navigate("/results");
  };
//stops the page from reloading when you submit the form.
  return (
    <form onSubmit={handleSubmit} className="flex justify-center gap-2 mt-10">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search Google..."
        className="border rounded-lg p-2 w-80 text-gray-700"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Search
      </button>
    </form>
  );
}
