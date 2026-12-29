export const paginate = <T>(items: readonly T[], requestedPage: number, pageSize: number) => {
    const totalCount = items.length;
    const pageCount = Math.ceil(totalCount / pageSize);
    const page = Math.min(Math.max(requestedPage, 1), Math.max(pageCount, 1));
    const startIndex = (page - 1) * pageSize;

    return {
        items: items.slice(startIndex, startIndex + pageSize),
        page,
        pageCount,
        totalCount,
        startIndex,
    };
};
