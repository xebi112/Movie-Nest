const API_KEY = import.meta.env.VITE_API_KEY;
const baseurl = "https://api.themoviedb.org/3";

export async function getmoviecategory(type, genreid = null) {
  let url = "";
  switch (type) {
    case "trending":
      url = `${baseurl}/trending/movie/day?api_key=${API_KEY}`;
      break;
    case "upcoming":
      url = `${baseurl}/movie/upcoming?api_key=${API_KEY}`;
      break;
    case "genre":
      url = `${baseurl}/discover/movie?api_key=${API_KEY}&with_genres=${genreid}`;
      break;

    default:
      throw new Error("Invalid movie type");
  }
  const res = await fetch(url);
  const data = await res.json();
  console.log(data.results);
  return data.results;
}
