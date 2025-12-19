import { useState } from "react";
import { useNavigate } from "react-router-dom";
function SearchBar() {
  const [moviesearch, setmoviesearch] = useState("");
  const navigate = useNavigate();
  const handlesearch = () => {
    if (moviesearch.trim()) {
      navigate(`/search/${encodeURIComponent(moviesearch)}`);
    }
  };
  return (
    <div className="SearchBar">
      <div className="search-box">
        <input
          className="search-input"
          type="text"
          placeholder="Search Movie/TV Shows..."
          value={moviesearch}
          onChange={(e) => setmoviesearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handlesearch()}
        />
        <button className="search-btn" onClick={handlesearch}>
          Search
        </button>
      </div>
    </div>
  );
}
export default SearchBar;
