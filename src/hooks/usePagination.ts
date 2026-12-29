import { useMemo, useState } from 'react';
import { paginate } from '@/utils/paginate';

export const usePagination = <T>(items: readonly T[], pageSize: number) => {
    const [page, setPage] = useState(1);
    const pagination = useMemo(() => paginate(items, page, pageSize), [items, page, pageSize]);

    return { ...pagination, setPage };
};
