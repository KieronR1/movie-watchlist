export type WatchlistStatus = 'to-watch' | 'watching' | 'watched' ;
export type LoadStatus = 'loading' | 'success' | 'error';
export interface Movie {
    id: string;
    title: string;
    year: number;
    genre: string;
    runtimeMinutes: number;
    status: WatchlistStatus;
    rating?: number;
    notes?: string;

}