export const isInvalidPriceRange = (minPrice, maxPrice) => {
    return (minPrice !== '' && (!Number.isFinite(Number(minPrice)) || Number(minPrice) < 0)) ||
        (maxPrice !== '' && (!Number.isFinite(Number(maxPrice)) || Number(maxPrice) < 0)) ||
        (minPrice !== '' && maxPrice !== '' && Number(minPrice) > Number(maxPrice));
}