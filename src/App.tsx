import {MovieCard} from "./components/MovieCard";
import type {Movie} from "./types/movie";
import {PageHeader} from "./components/PageHeader";
import { StatusMessage } from "./components/StatusMessage";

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
      <PageHeader title= "My Movie Watchlist" subtitle="your subtitles here"/>
      <StatusMessage
       kind="error"
       message="this is a test error"
       onRetry={() => console.log("Try again clicked")} />
      {sampleMovies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </main>
  );
}

export default App;