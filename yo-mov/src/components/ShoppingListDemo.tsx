type Props = {
    title: string;
    description: string;
    query: string;
    onQueryChange: (query: string) => void;
    onRefresh: () => void;
    renderCount: number;
    calculationCount: number;
    items: string[];
};

export default function ShoppingListDemo({
    title,
    description,
    query,
    onQueryChange,
    onRefresh,
    renderCount,
    calculationCount,
    items,
}: Props) {
    return (
        <section className="mx-auto max-w-3xl">
            <div className="mb-8">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-300">
                    React rendering example
                </p>
                <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-6xl">
                    {title}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400">{description}</p>
            </div>

            <div className="mb-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/4 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Component renders</p>
                    <p className="mt-2 text-3xl font-black text-white">{renderCount}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/4 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Filter calculations</p>
                    <p className="mt-2 text-3xl font-black text-lime-300">{calculationCount}</p>
                </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/4 p-5 sm:p-7">
                <label className="block text-sm font-semibold text-zinc-200" htmlFor="item-filter">
                    Search discovery items
                </label>
                <input
                    id="item-filter"
                    value={query}
                    onChange={(event) => onQueryChange(event.target.value)}
                    placeholder="Try typing: desk"
                    className="mt-3 w-full rounded-xl border border-white/15 bg-zinc-900 px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-lime-300"
                />

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <h2 className="font-bold text-white">Discovery results</h2>
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-zinc-500">
                            {items.length} {items.length === 1 ? 'item' : 'items'} found
                        </span>
                        <button
                            type="button"
                            onClick={onRefresh}
                            className="rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-zinc-300 transition hover:border-lime-300 hover:text-lime-200"
                        >
                            Trigger unrelated render
                        </button>
                    </div>
                </div>

                {items.length > 0 ? (
                    <ul className="mt-4 space-y-2">
                        {items.map((item) => (
                            <li
                                key={item}
                                className="rounded-xl border border-white/10 bg-zinc-900/70 px-4 py-3 text-zinc-200"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="mt-5 rounded-xl border border-dashed border-white/15 p-5 text-center text-zinc-500">
                        No items match your filter.
                    </p>
                )}
            </div>
        </section>
    );
}
