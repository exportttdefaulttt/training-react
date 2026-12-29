export type SalarySort = 'none' | 'asc' | 'desc';

export type EmployeeFilter = 'all' | 'bonus' | 'important';

type FilterButton = {
    value: EmployeeFilter;
    label: string;
};

export const FILTER_BUTTONS: FilterButton[] = [
    { value: 'all', label: 'Все сотрудники' },
    { value: 'bonus', label: 'Получат премию' },
    { value: 'important', label: 'Важные' },
];
