import { useState } from "react";

function SearchBar({ setCity }) {
  const [input, setInput] = useState("");

  const handleSearch = () => {
    if (!input.trim()) return;
    setCity(input);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter destination..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;