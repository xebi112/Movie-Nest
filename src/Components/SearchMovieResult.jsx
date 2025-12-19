import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { findmovie } from "./searchAPI";
import SearchBar from "./SearchBar";
function SearchResult() {
  const [SearchMovie, setSearchMovie] = useState("");
  const { moviesearch } = useParams();
  useEffect(() => {
    const fetchdata = async () => {
      const results = await findmovie(moviesearch);
      setSearchMovie(results);
    };
    fetchdata();
  }, [moviesearch]);

  return (
    <div>
      <div>
        <SearchBar />
      </div>

      {SearchMovie.length > 0 ? (
        SearchMovie.map((movie, index) => (
          <div key={index}>
            <img
              src={
                movie.backdrop_path
                  ? `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`
                  : "/placeholder.png"
              }
              loading="lazy"
            />
          </div>
        ))
      ) : (
        <p>Internet eror</p>
      )}
    </div>
  );
}
export default SearchResult;
