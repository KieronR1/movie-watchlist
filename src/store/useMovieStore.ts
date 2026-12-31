import { create } from "zustand";
import type { LoadStatus, Movie, NewMovie } from "../types/movie";
import * as movieService from "../services/MovieServices";

interface MovieState {
  movies: Movie[];
  status: LoadStatus;
  loadMovies: () => Promise<void>;
  addMovie: (data: NewMovie) => Promise<void>;
  updateMovie: (movie: Movie) => Promise<void>;
  deleteMovie: (id: string) => Promise<void>;
}

export const useMovieStore = create<MovieState>()((set, get) => ({
  movies: [],
  status: "idle",

  loadMovies: async () => {
    if (get().status === "loading" || get().status === "success") return;
    set({ status: "loading" });
    try {
      const movies = await movieService.fetchMovies();
      set({ movies, status: "success" });
    } catch {
      set({ status: "error" });
    }
  },

  addMovie: async (data) => {
    const created = await movieService.createMovie(data);
    set((state) => ({ movies: [...state.movies, created] }));
  },

  updateMovie: async (movie) => {
    const updated = await movieService.updateMovie(movie);
    set((state) => ({
      movies: state.movies.map((m) => (m.id === updated.id ? updated : m)),
    }));
  },

  deleteMovie: async (id) => {
    const deletedId = await movieService.deleteMovie(id);
    set((state) => ({
      movies: state.movies.filter((m) => m.id !== deletedId),
    }));
  },
}));