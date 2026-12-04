function formatId(id: string | number | undefined): string {
    console.log(`Formatting ID: ${id}`);

    if (typeof id === 'string') {
        return id.toUpperCase();
    }

    if (typeof id === 'undefined') {
        return 'sorry we cannot process';
    }

    return id.toFixed(0);
}
