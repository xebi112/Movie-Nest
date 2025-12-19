import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Components/Home-page";
import SearchResult from "./Components/SearchMovieResult";
import "./index.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search/:moviesearch" element={<SearchResult />} />
      </Routes>
    </Router>
  );
}

export default App;
