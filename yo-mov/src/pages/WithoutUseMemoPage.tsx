import { useRef, useState } from 'react';
import ShoppingListDemo from '../components/ShoppingListDemo';

const discoveryItems = ['Notebook', 'Backpack', 'Desk lamp', 'Water bottle', 'Headphones'];

export default function WithoutUseMemoPage() {
    console.count('[Without useMemo] render');

    const [query, setQuery] = useState('');
    const [, setRenderVersion] = useState(0);
    const renderCount = useRef(0);
    const calculationCount = useRef(0);
    renderCount.current += 1;

    // This derived list is recalculated on every render.
    calculationCount.current += 1;
    console.count('[Without useMemo] filter calculation');
    const filteredItems = discoveryItems.filter((item) =>
        item.toLowerCase().includes(query.toLowerCase()),
    );

    return (
        <ShoppingListDemo
            title="Without useMemo"
            description="The discovery results are filtered directly during every render."
            query={query}
            onQueryChange={setQuery}
            onRefresh={() => setRenderVersion((version) => version + 1)}
            renderCount={renderCount.current}
            calculationCount={calculationCount.current}
            items={filteredItems}
        />
    );
}
