import { Popularmovie } from "./popularmoviesAPI";
import { useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import Moviecategory from "./Moviecategory-page";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { Autoplay, Pagination } from "swiper/modules";

function Home() {
  const [showpopularmovies, setShowpopularmovies] = useState([]);

  useEffect(() => {
    const loadpopular = async () => {
      const movies = await Popularmovie();
      setShowpopularmovies(movies);
    };
    loadpopular();
  }, []);

  return (
    <>
      <div>
        <div className="SearchBar">
          <p className="app-name">MOVIE-NEST</p>
          <SearchBar />
        </div>

        {/* SLIDER */}
        {showpopularmovies.length > 0 ? (
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 6000, disableOnInteraction: false }}
            loop={true}
            spaceBetween={20}
            slidesPerView={1}
            centeredSlides={true}
            pagination={{ clickable: true }}
            className="hero-swiper"
          >
            {showpopularmovies.map((movie, index) => (
              <SwiperSlide key={index}>
                <div className="hero-slide">
                  <img
                    className="hero-img"
                    src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`}
                    loading="lazy"
                    alt={movie.title}
                  />
                  <div className="banner-overlay"></div>
                  <div className="movie-info">
                    <p className="movie-title">{movie.title}</p>
                    <p className="movie-date">{movie.release_date}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <p>Connection lost or loading...</p>
        )}
      </div>
      <div>
        <Moviecategory category="Trending Movies🔥" type="trending" />
        <Moviecategory category="upcoming Movies🎬" type="upcoming" />
        <Moviecategory category="Action Movies" type="genre" genreid={28} />
        <Moviecategory category="Drama Movies" type="genre" genreid={18} />
        <Moviecategory category="Comedy" type="genre" genreid={35} />
        <Moviecategory category="Fantasy" type="genre" genreid={14} />
        <Moviecategory category="Romance" type="genre" genreid={10749} />
        <Moviecategory category="Anime/Animation" type="genre" genreid={16} />
        <Moviecategory category="Horror Movies" type="genre" genreid={27} />
      </div>
    </>
  );
}
export default Home;
