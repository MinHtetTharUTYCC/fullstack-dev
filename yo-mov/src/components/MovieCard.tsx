import type { KeyboardEvent } from 'react';
import type { TmdbMovie } from '../types/tmdb';

type Props = {
    movie: TmdbMovie;
    poster: string | null;
    onSelect: (movieId: number) => void;
};

export default function MovieCard({ movie, poster, onSelect }: Props) {
    const releaseYear = movie.release_date ? movie.release_date.slice(0, 4) : 'TBA';
    const rating = movie.vote_count > 0 ? movie.vote_average.toFixed(1) : 'N/A';

    const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onSelect(movie.id);
        }
    };

    return (
        <article
            role="button"
            tabIndex={0}
            aria-label={`View details for ${movie.title}`}
            onClick={() => onSelect(movie.id)}
            onKeyDown={(event) => handleKeyDown(event)}
            className="group cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/4 transition hover:-translate-y-1 hover:border-lime-300/50 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300"
        >
            <div className="relative aspect-2/3 overflow-hidden bg-zinc-900">
                {poster ? (
                    <img
                        src={poster}
                        alt={`Poster for ${movie.title}`}
                        className="size-full object-cover transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="grid size-full place-items-center p-6 text-center text-sm font-semibold text-zinc-500">
                        No poster available
                    </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-zinc-950/90 to-transparent p-4 pt-12">
                    <span className="rounded-full bg-black/50 px-2.5 py-1 text-xs font-bold text-lime-200">
                        ★ {rating}
                    </span>
                </div>
            </div>
            <div className="space-y-3 p-4">
                <div>
                    <h2 className="line-clamp-2 min-h-12 font-bold text-white">{movie.title}</h2>
                    <p className="mt-1 text-sm text-zinc-500">{releaseYear}</p>
                </div>
            </div>
        </article>
    );
}