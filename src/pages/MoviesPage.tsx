import { useEffect, useState } from "react";
import { MovieCard } from "../components/MovieCard";
import { PageHeader } from "../components/PageHeader";
import { StatusMessage } from "../components/StatusMessage";
import {fetchMovies} from "../services/MovieServices";
import type {LoadStatus, Movie} from "../types/movie";

export function MoviesPage() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [status, setStatus] = useState<LoadStatus>("loading");
    const [attempt, setAttempt] = useState(1);
 
    useEffect(() => {
        async function loadMovies() {
            try {
                const data = await fetchMovies();
                setMovies(data);
                setStatus("success");
            } catch {
                setStatus("error");
            }
        }
        void loadMovies();
        }, [attempt]);
        
        function handleRetry() {
            setStatus("loading");
            setAttempt(attempt + 1);
    }
    return (
        <main>
            <PageHeader title="My movie Watchlist" subtitle= "keep track of films to watch and films you've seen"  />
       { status === "loading" && (
        <StatusMessage kind="loading" message="Loading movies..." />
       )}

       {status === "error" &&(
        <StatusMessage
        kind="error"
        message="we couldn't load your movies."
        onRetry={handleRetry} />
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