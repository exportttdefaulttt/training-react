export type SearchQuery = string;

export type SalarySort = 'none' | 'asc' | 'desc';

export type ActiveFilter = 'all' | 'bonus' | 'important';

type FilterButton = {
    name: ActiveFilter;
    label: string;
}

export const FILTER_BUTTONS: FilterButton[] = [
    { name: 'all', label: 'Все сотрудники' },
    { name: 'bonus', label: 'Получат премию' },
    { name: 'important', label: 'Важные' }
];