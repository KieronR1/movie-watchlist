import {MovieCard} from "./components/MovieCard";
import type {Movie} from "./types/movie";

const sampleMovies: Movie[] = [
  {
    id: "m1",
    title: "Black Panther",
    year: 2018,
    genre: "Action",
    runtimeMinutes: 134,
    status: "watched",
    rating: 5,
  },
  {
    id: "m2",
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi",
    runtimeMinutes: 148,
    status: "to-watch"
  },
  {
    id: "m3",
    title: "The Godfather",
    year: 1972,
    genre: "Crime",
    runtimeMinutes: 175,
    status: "watching"
  }
];

function App() {
  return (
    <main>
      <h1>My Movie Watchlist</h1>
      {sampleMovies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </main>
  );
}

export default App;