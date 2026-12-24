export type MovieFilters = {
    query: string;
    genreId: string;
    year: string;
    sortBy: string;
};

export const defaultFilters: MovieFilters = {
    query: '',
    genreId: '',
    year: '',
    sortBy: 'popularity.desc',
};

const validSorts = new Set([
    'popularity.desc',
    'vote_average.desc',
    'primary_release_date.desc',
    'title.asc',
]);

export function filtersFromUrl(searchParams: URLSearchParams): MovieFilters {
    const sortBy = searchParams.get('sort') ?? '';

    return {
        query: searchParams.get('q') ?? '',
        genreId: searchParams.get('genre') ?? '',
        year: searchParams.get('year') ?? '',
        sortBy: validSorts.has(sortBy) ? sortBy : defaultFilters.sortBy,
    };
}

export function pageFromUrl(searchParams: URLSearchParams): number {
    const page = Number(searchParams.get('page'));
    return Number.isInteger(page) && page > 0 ? page : 1;
}

export function setOptionalParam(
    searchParams: URLSearchParams,
    name: string,
    value: string,
    defaultValue = '',
) {
    if (value && value !== defaultValue) {
        searchParams.set(name, value);
    } else {
        searchParams.delete(name);
    }
}
