//API to ftch popular movies
const API_KEY = "4db6ba9846f4cc0b6a16a2a56a1bc714";
const baseurl = "https://api.themoviedb.org/3";

export async function Popularmovie() {
  try {
    const url = `${baseurl}/movie/popular?api_key=${API_KEY}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("cant fetch movie");
    const data = await res.json();
    return data.results;
  } catch (error) {
    console.log("error:failed to fetch popular movies", error);
    return [];
  }
}
