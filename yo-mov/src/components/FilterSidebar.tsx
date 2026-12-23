import type { ChangeEvent, SubmitEvent } from 'react';
import { useState } from 'react';
import type { Genre } from '../types/tmdb';
import Pagination from './Pagination';

export type MovieFilters = {
    query: string;
    genreId: string;
    year: string;
    sortBy: string;
};

type Props = {
    filters: MovieFilters;
    genres: Genre[];
    loading: boolean;
    onFilterChange: (name: 'genreId' | 'year' | 'sortBy', value: string) => void;
    onSearchSubmit: (query: string) => void;
    onReset: () => void;
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

const sortOptions = [
    { value: 'popularity.desc', label: 'Most popular' },
    { value: 'vote_average.desc', label: 'Highest rated' },
    { value: 'primary_release_date.desc', label: 'Newest releases' },
    { value: 'title.asc', label: 'Title A–Z' },
];

type SearchFormProps = {
    initialQuery: string;
    loading: boolean;
    onSearchSubmit: (query: string) => void;
};

function SearchForm({ initialQuery, loading, onSearchSubmit }: SearchFormProps) {
    const [searchQuery, setSearchQuery] = useState(initialQuery);

    const submitSearch = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        const query = searchQuery.trim();
        if (!query) return;
        onSearchSubmit(query);
    };

    return (
        <form className="mb-5" onSubmit={submitSearch}>
            <label className="block">
                <span className="mb-2 block text-sm font-semibold text-zinc-200">
                    Search movies
                </span>
                <input
                    name="query"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Try a title..."
                    className="w-full rounded-xl border border-white/10 bg-zinc-900 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-lime-300 focus:ring-2 focus:ring-lime-300/20"
                />
            </label>
            <button
                type="submit"
                disabled={loading || !searchQuery.trim()}
                className={`mt-3 w-full rounded-xl bg-lime-300 px-4 py-3 text-sm font-bold text-zinc-950 transition hover:bg-lime-200 disabled:opacity-60 ${loading ? 'cursor-wait' : 'disabled:cursor-not-allowed'}`}
            >
                {loading ? 'Loading...' : 'Search'}
            </button>
        </form>
    );
}

export default function FilterSidebar({
    filters,
    genres,
    loading,
    onFilterChange,
    onSearchSubmit,
    onReset,
    page,
    totalPages,
    onPageChange,
}: Props) {
    const update = (event: ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
        const name = event.target.name as 'genreId' | 'year' | 'sortBy';
        onFilterChange(name, event.target.value);
    };

    return (
        <aside className="h-fit rounded-3xl border border-white/10 bg-white/4 p-5 lg:sticky lg:top-6">
            <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime-300">
                    Filters
                </p>
            </div>

            <SearchForm
                key={filters.query}
                initialQuery={filters.query}
                loading={loading}
                onSearchSubmit={onSearchSubmit}
            />
            <div className="space-y-5">
                <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-zinc-200">Genre</span>
                    <select
                        name="genreId"
                        value={filters.genreId}
                        onChange={update}
                        className="w-full rounded-xl border border-white/10 bg-zinc-900 px-3 py-2.5 text-sm text-white outline-none transition focus:border-lime-300 focus:ring-2 focus:ring-lime-300/20"
                    >
                        <option value="">All genres</option>
                        {genres.map((genre) => (
                            <option key={genre.id} value={genre.id}>
                                {genre.name}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-zinc-200">
                        Release year
                    </span>
                    <input
                        name="year"
                        type="number"
                        min="1878"
                        max="2100"
                        value={filters.year}
                        onChange={update}
                        placeholder="Any year"
                        className="w-full rounded-xl border border-white/10 bg-zinc-900 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-lime-300 focus:ring-2 focus:ring-lime-300/20"
                    />
                </label>

                <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-zinc-200">Sort by</span>
                    <select
                        name="sortBy"
                        value={filters.sortBy}
                        onChange={update}
                        className="w-full rounded-xl border border-white/10 bg-zinc-900 px-3 py-2.5 text-sm text-white outline-none transition focus:border-lime-300 focus:ring-2 focus:ring-lime-300/20"
                    >
                        {sortOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </label>

                <div className="pt-1">
                    <button
                        type="button"
                        onClick={onReset}
                        className="w-full rounded-xl border border-white/15 px-4 py-3 text-sm font-bold text-zinc-200 transition hover:border-white/30 hover:bg-white/5"
                    >
                        Reset
                    </button>
                </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">
                    Pages
                </p>
                <Pagination page={page} totalPages={totalPages} onChange={onPageChange} />
            </div>
        </aside>
    );
}