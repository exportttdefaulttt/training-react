import { ChevronLeft, ChevronRight } from 'lucide-react';

import './Pagination.scss';

interface PaginationProps {
    page: number;
    pageCount: number;
    visibleCount: number;
    totalCount: number;
    ariaLabel: string;
    onPageChange?: (page: number) => void;
}

type PageItem = number | 'leading-ellipsis' | 'trailing-ellipsis';

const getPageItems = (page: number, pageCount: number): PageItem[] => {
    if (pageCount <= 7) {
        return Array.from({ length: pageCount }, (_, index) => index + 1);
    }

    if (page <= 4) {
        return [1, 2, 3, 4, 5, 'trailing-ellipsis', pageCount];
    }

    if (page >= pageCount - 3) {
        return [1, 'leading-ellipsis', pageCount - 4, pageCount - 3, pageCount - 2, pageCount - 1, pageCount];
    }

    return [1, 'leading-ellipsis', page - 1, page, page + 1, 'trailing-ellipsis', pageCount];
};

const Pagination = ({
    page,
    pageCount,
    visibleCount,
    totalCount,
    ariaLabel,
    onPageChange,
}: PaginationProps) => {
    if (totalCount === 0) return null;

    return (
        <div className="pagination">
            <p className="pagination__status" aria-live="polite">
                Показано <strong>{visibleCount}</strong> из <strong>{totalCount}</strong>
            </p>

            {pageCount > 1 && (
                <nav className="pagination__navigation" aria-label={ariaLabel}>
                    <button
                        type="button"
                        className="pagination__button pagination__button_arrow"
                        aria-label="Предыдущая страница"
                        disabled={!onPageChange || page <= 1}
                        onClick={() => onPageChange?.(page - 1)}
                    >
                        <ChevronLeft size={18} aria-hidden="true" />
                    </button>

                    {getPageItems(page, pageCount).map(item => {
                        if (typeof item !== 'number') {
                            return (
                                <span key={item} className="pagination__ellipsis" aria-hidden="true">
                                    …
                                </span>
                            );
                        }

                        const isCurrent = item === page;

                        return (
                            <button
                                key={item}
                                type="button"
                                className="pagination__button"
                                aria-label={`Страница ${item}`}
                                aria-current={isCurrent ? 'page' : undefined}
                                disabled={!onPageChange}
                                onClick={isCurrent ? undefined : () => onPageChange?.(item)}
                            >
                                {item}
                            </button>
                        );
                    })}

                    <button
                        type="button"
                        className="pagination__button pagination__button_arrow"
                        aria-label="Следующая страница"
                        disabled={!onPageChange || page >= pageCount}
                        onClick={() => onPageChange?.(page + 1)}
                    >
                        <ChevronRight size={18} aria-hidden="true" />
                    </button>
                </nav>
            )}
        </div>
    );
};

export default Pagination;
