import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router';
import { backdropUrl, posterUrl, tmdbFetch } from '../lib/tmdb';
import type { ImageConfiguration, MovieDetails } from '../types/tmdb';
import MovieDetail from '../components/MovieDetail';

export default function MovieDetailPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { movieId } = useParams(); //movieId is a string | undefined here

    const parsedMovieId = Number(movieId);
    const isValidMovieId = Number.isInteger(parsedMovieId) && parsedMovieId > 0;

    const [movie, setMovie] = useState<MovieDetails | null>(null);
    const [imageConfiguration, setImageConfiguration] =
        useState<ImageConfiguration | null>(null);

    const [loading, setLoading] = useState(isValidMovieId);
    const [errorMessage, setErrorMessage] = useState('');


    const fromDirectory =
        typeof location.state === 'object' &&
            location.state !== null &&
            'from' in location.state &&
            typeof location.state.from === 'string'
            ? location.state.from
            : '/';


    useEffect(() => {
        if (!isValidMovieId) return;

        let cancelled = false;

        Promise.all([
            tmdbFetch<MovieDetails>(`/movie/${parsedMovieId}`, { language: 'en-US' }),
            tmdbFetch<ImageConfiguration>('/configuration'),
        ])
            .then(([movieData, configuration]) => {
                if (cancelled) return;
                setMovie(movieData);
                setImageConfiguration(configuration);
            })
            .catch((error: Error) => {
                if (!cancelled) setErrorMessage(error.message);
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [isValidMovieId, parsedMovieId]);

    return (
        <MovieDetail
            movie={movie}
            poster={posterUrl(imageConfiguration, movie?.poster_path ?? null)}
            backdrop={backdropUrl(imageConfiguration, movie?.backdrop_path ?? null)}
            loading={loading}
            errorMessage={
                isValidMovieId ? errorMessage : 'The movie ID in this URL is invalid.'
            }
            onBack={() => navigate(fromDirectory)}
        />
    );
}