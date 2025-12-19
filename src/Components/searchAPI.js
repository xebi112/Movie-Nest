const API_KEY = import.meta.env.VITE_API_KEY;
const baseurl = "https://api.themoviedb.org/3";

export async function findmovie(fetchmoviesearch = "") {
  const url = `${baseurl}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
    fetchmoviesearch
  )}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("cant find search");
  const data = await res.json();
  return data.results;
}
