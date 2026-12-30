import type { MovieDetails as MovieDetailsData } from '../types/tmdb';

type Props = {
    movie: MovieDetailsData | null;
    poster: string | null;
    backdrop: string | null;
    loading: boolean;
    errorMessage: string;
    onBack: () => void;
};

export default function MovieDetail({
    movie,
    poster,
    backdrop,
    loading,
    errorMessage,
    onBack,
}: Props) {
    return (
        <section aria-labelledby="movie-detail-heading">
            <button
                type="button"
                onClick={onBack}
                className="mb-8 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-bold text-zinc-200 transition hover:border-lime-300 hover:text-lime-200"
            >
                ← Back to directory
            </button>

            {loading && (
                <div className="rounded-3xl border border-white/10 bg-white/4 p-8 text-zinc-300">
                    Loading movie details...
                </div>
            )}

            {errorMessage && (
                <div
                    className="rounded-3xl border border-red-400/30 bg-red-400/10 p-8 text-red-100"
                    role="alert"
                >
                    {errorMessage}
                </div>
            )}

            {!loading && !errorMessage && !movie && (
                <div className="rounded-3xl border border-white/10 bg-white/4 p-8 text-zinc-300">
                    Movie details are unavailable.
                </div>
            )}


            {!loading && !errorMessage && movie && (
                <div className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-zinc-950">
                    {backdrop && (
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-cover bg-center opacity-40"
                            style={{ backgroundImage: `url(${backdrop})` }}
                        />
                    )}
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-linear-to-br from-zinc-950 via-zinc-950/85 to-zinc-950/70"
                    />

                    <div className="relative grid gap-8 p-5 sm:p-8 lg:grid-cols-[280px_1fr]">
                        <div className="aspect-2/3 overflow-hidden rounded-2xl bg-zinc-900">
                            {poster ? (
                                <img
                                    src={poster}
                                    alt={`Poster for ${movie.title}`}
                                    className="size-full object-cover"
                                />
                            ) : (
                                <div className="grid size-full place-items-center p-6 text-center text-sm font-semibold text-zinc-500">
                                    No poster available
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col justify-center">
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
                                Movie details
                            </p>
                            <h1
                                id="movie-detail-heading"
                                className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl"
                            >
                                {movie.title}
                            </h1>
                            {movie.tagline && (
                                <p className="mt-3 text-lg italic text-zinc-400">{movie.tagline}</p>
                            )}

                            <div className="mt-6 flex flex-wrap gap-2 text-sm text-zinc-300">
                                <span className="rounded-full bg-white/10 px-3 py-1.5">
                                    {movie.release_date || 'Release date unavailable'}
                                </span>
                                <span className="rounded-full bg-white/10 px-3 py-1.5">
                                    ★ {movie.vote_count > 0 ? movie.vote_average.toFixed(1) : 'N/A'}
                                </span>
                                {movie.runtime && (
                                    <span className="rounded-full bg-white/10 px-3 py-1.5">
                                        {movie.runtime} min
                                    </span>
                                )}
                                {movie.status && (
                                    <span className="rounded-full bg-white/10 px-3 py-1.5">
                                        {movie.status}
                                    </span>
                                )}
                            </div>

                            <div className="mt-5 flex flex-wrap gap-2">
                                {movie.genres.map((genre) => (
                                    <span key={genre.id} className="text-sm text-lime-200">
                                        #{genre.name}
                                    </span>
                                ))}
                            </div>

                            <p className="mt-8 max-w-2xl text-base leading-8 text-zinc-300">
                                {movie.overview || 'No overview is available for this movie.'}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}