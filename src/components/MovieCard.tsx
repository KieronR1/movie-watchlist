import type { Movie } from "../types/movie";

interface MovieCardProps {
    movie: Movie;
}

export function MovieCard ({ movie }: MovieCardProps) {
    return (
        <article>
            <h2>{movie.title}</h2>
            <p>{movie.year}</p>
            <p>{movie.genre}</p>
            <p>{movie.runtimeMinutes} minutes</p>
            <p>Status: {movie.status}</p>
            {movie.rating !== undefined && <p>Rating: {movie.rating} out of 5</p>}
        </article>
    );
}
