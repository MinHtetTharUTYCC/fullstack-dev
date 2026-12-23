type Props = {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
};

export default function Pagination({ page, totalPages, onChange }: Props) {
    if (totalPages <= 1) {
        return null;
    }

    return (
        <nav className="mt-10 flex items-center justify-between gap-4" aria-label="Pagination">
            <button
                type="button"
                onClick={() => onChange(page - 1)}
                disabled={page <= 1}
                className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-bold text-zinc-200 transition hover:border-lime-300 hover:text-lime-200 disabled:cursor-not-allowed disabled:opacity-30"
            >
                Previous
            </button>
            <span className="text-sm font-semibold text-zinc-500">
                Page <span className="text-zinc-200">{page}</span> of{' '}
                <span className="text-zinc-200">{totalPages}</span>
            </span>
            <button
                type="button"
                onClick={() => onChange(page + 1)}
                disabled={page >= totalPages}
                className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-bold text-zinc-200 transition hover:border-lime-300 hover:text-lime-200 disabled:cursor-not-allowed disabled:opacity-30"
            >
                Next
            </button>
        </nav>
    );
}