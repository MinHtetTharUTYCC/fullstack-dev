import type { SubmitEvent } from 'react';
import { useState } from 'react';

type SearchFormProps = {
    initialQuery: string;
    loading: boolean;
    onSearchSubmit: (query: string) => void;
};

export default function SearchForm({ initialQuery, loading, onSearchSubmit }: SearchFormProps) {
    const [searchQuery, setSearchQuery] = useState(initialQuery);

    const submitSearch = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();


        const newQuery = searchQuery.trim();
        if (!newQuery) return; // if (newQuery === '') return;
        onSearchSubmit(newQuery);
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
                // disabled={loading || searchQuery === ''}
                className={`mt-3 w-full rounded-xl bg-lime-300 px-4 py-3 text-sm font-bold text-zinc-950 transition hover:bg-lime-200 disabled:opacity-60 ${loading ? 'cursor-wait' : 'disabled:cursor-not-allowed'}`}
            >
                {loading ? 'Loading...' : 'Search'}
            </button>
        </form>
    );
}
