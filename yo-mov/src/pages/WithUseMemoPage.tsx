import { useMemo, useRef, useState } from 'react';
import ShoppingListDemo from '../components/ShoppingListDemo';

const discoveryItems = ['Notebook', 'Backpack', 'Desk lamp', 'Water bottle', 'Headphones'];

export default function WithUseMemoPage() {
    console.count('[With useMemo] render');

    const [query, setQuery] = useState('');
    const [, setRenderVersion] = useState(0);
    const renderCount = useRef(0);
    const calculationCount = useRef(0);
    renderCount.current += 1;

    // Reuse the previous result while the filter input stays unchanged.
    const filteredItems = useMemo(
        () => {
            calculationCount.current += 1;
            console.count('[With useMemo] filter calculation');
            return discoveryItems.filter((item) => item.toLowerCase().includes(query.toLowerCase()));
        },
        [query],
    );

    return (
        <ShoppingListDemo
            title="With useMemo"
            description="The discovery results are memoized and recalculated only when the search changes."
            query={query}
            onQueryChange={setQuery}
            onRefresh={() => setRenderVersion((version) => version + 1)}
            renderCount={renderCount.current}
            calculationCount={calculationCount.current}
            items={filteredItems}
        />
    );
}
