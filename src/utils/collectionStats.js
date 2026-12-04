export function getCollectionStats(writings) {
    var counts = {};
    var total = 0;

    for (var i = 0; i < writings.length; i++) {
        var category = writings[i].category;
        counts[category] = (counts[category] || 0) + 1;
        total++;
    }

    return {
        categoryCounts: counts,
        writingCount: total
    };
}

export function getReadingTime(content) {
    if (!content || !content.trim()) {
        return 0;
    }
    const words = content.trim().split(/\s+/).length;
    const wordsPerMinute = 200;

    return Math.ceil(words / wordsPerMinute);
}