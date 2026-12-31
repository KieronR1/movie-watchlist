import type { Movie } from "../types/movie";
const MOVIES_URL = `${import.meta.env.BASE_URL}data/movies.json`;

export async function fetchMovies() : Promise<Movie []> {
    const response = await fetch (MOVIES_URL);

    if(!response.ok) {
        throw new Error(`Could not load movies (${response.status})`);
    }
    return (await response.json()) as Movie[];
}