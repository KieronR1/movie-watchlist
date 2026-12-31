
import type { Movie, NewMovie } from "../types/movie";
const MOVIES_URL = `${import.meta.env.BASE_URL}data/movies.json`;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchMovies() : Promise<Movie []> {
    const response = await fetch (MOVIES_URL);
   
    if(!response.ok) {
        throw new Error(`Could not load movies (${response.status})`);
    }
    return (await response.json()) as Movie[];
}

    export async function createMovie(data: NewMovie): Promise<Movie> {
  await wait(400);
  return { ...data, id: crypto.randomUUID() };
    }

    export async function updateMovie(data: Movie): Promise<Movie> {
  await wait(400);
  return data;
}

export async function deleteMovie(id: string): Promise<string> {
  await wait(400);
  return id;
}

