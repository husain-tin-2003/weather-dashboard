import { useState } from "react";
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";

function SearchBar({ onSearch }) {
  const [searchInput, setSearchInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput);
      setSearchInput("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-group input-group-lg shadow-lg">
        <span className="input-group-text bg-white border-0">
          <FaSearch className="text-primary" />
        </span>
        <input
          type="text"
          className="form-control border-0"
          placeholder="Search city... (e.g., London, New York, Tokyo)"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">
          Search
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
