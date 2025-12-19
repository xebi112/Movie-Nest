import { useEffect, useState } from "react";
import { getmoviecategory } from "./movieCategoryAPI";

function Moviecategory({ category, type, genreid }) {
  const [movies, setmovies] = useState([]);
  const [fav, setfav] = useState([]);
  const [loading, setLoading] = useState(true); // track loading state

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const categories = await getmoviecategory(type, genreid);
      setmovies(categories);
      setfav(Array(categories.length).fill(false)); // initialize favs
      setLoading(false);
    };
    load();
  }, [type, genreid]);

  // toggle favorite
  function selectedfacicon(index) {
    const newset = [...fav];
    newset[index] = !newset[index];
    setfav(newset);
  }

  return (
    <div className="category-row">
      <p className="category-name">{category}</p>
      <div className="row">
        {loading
          ? // show skeletons while loading
            Array(5)
              .fill(0)
              .map((_, idx) => (
                <div className="movie-card skeleton" key={idx}>
                  <div className="skeleton-img"></div>
                  <div className="skeleton-text"></div>
                </div>
              ))
          : movies.map((movie, index) => (
              <div className="movie-card" key={index}>
                <i
                  className="fas fa-star fav-icon"
                  style={{ color: fav[index] ? "gold" : "white" }}
                  onClick={() => selectedfacicon(index)}
                ></i>
                <img
                  src={
                    movie.backdrop_path
                      ? `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`
                      : "/placeholder.png"
                  }
                  loading="lazy"
                  className="movie-img"
                />
                <div className="category-movie-title">
                  <p>{movie.title || movie.original_title}</p>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
}

export default Moviecategory;
