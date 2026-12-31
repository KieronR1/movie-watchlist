import { useEffect } from "react";
import { MovieCard } from "../components/MovieCard";
import { PageHeader } from "../components/PageHeader";
import { StatusMessage } from "../components/StatusMessage";
import { useMovieStore } from "../store/useMovieStore";

export function MoviesPage() {
  const movies = useMovieStore((state) => state.movies);
  const status = useMovieStore((state) => state.status);
  const loadMovies = useMovieStore((state) => state.loadMovies);

  useEffect(() => {
    void loadMovies();
  }, [loadMovies]);
    return (
        <main>
            <PageHeader title="My movie Watchlist" subtitle= "keep track of films to watch and films you've seen"  />
       { (status === "idle" || status === "loading") && (
        <StatusMessage kind="loading" message="Loading movies..." />
       )}

       {status === "error" &&(
        <StatusMessage
        kind="error"
        message="we couldn't load your movies."
        onRetry={loadMovies} />
       )}
 {/* if the status is success and the movies array is empty,
 we will show a message to the user that they need to add movies to their list */}

        {status === "success" && movies.length === 0 && (
            <StatusMessage
            kind='empty'
            message="add films to your list to view them here."
            /> )}
       

       {status === "success" &&
       movies.map((movie) => <MovieCard key={movie.id} movie={movie}/>
      )}
    </main>
    );

}