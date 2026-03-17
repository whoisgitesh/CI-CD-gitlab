import React from "react";
import ReactDOM from "react-dom/client";

const Search_bar = (props) => {
  const { search, setSearch } = props;
  return (
    <div className="search">
      <div>
        <img src="/search.svg" alt="search-icon" />
        <input
          className="text-xl"
          type="text"
          placeholder="Search through thousands of movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </div>
  );
};
export default Search_bar;
