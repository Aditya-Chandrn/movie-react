import React from "react";

const Search = ({ searchText, setSearchText }) => {
  return (
    <div className="px-10 w-full">
      <input
        type="text"
        placeholder="Search movie ..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="px-5 py-2 border outline-0 text-xl w-full rounded-xl focus:ring-2 focus:border-amber-500 focus:ring-amber-500"
      />
    </div>
  );
};

export default Search;
