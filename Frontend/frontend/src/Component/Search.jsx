import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../Context/App_Context.jsx";

function SearchBar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?search=${query}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="my-4">
      <div className="input-group input-group-lg mx-auto" style={{ maxWidth: "700px" }}>
        <input type="text" className="form-control" placeholder="Search for cement, steel, tiles..." value={query}
          onChange={(e) => setQuery(e.target.value)} />
        <button className="btn btn-primary fw-semibold" type="submit">  Search</button>
      </div>
    </form>
  );
}

export default SearchBar;
