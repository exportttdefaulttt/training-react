import { createAppSelector } from '@/store/helpers';
import { filtersSliceSelectors } from '@/store/slices/filtersSlice';
import { employeesAdapterGetSelectors } from '@/store/slices/employeesSlice';
import { getEmployeeHistory } from '@/utils/employeeHistory';
import { paginate } from '@/utils/paginate';

import type { RootState } from '@/store';
import type { Statistics } from '@/shared/statistics';

const EMPLOYEES_PAGE_SIZE = 8;

export const {
    selectAll: selectAllEmployees,
    selectById: selectEmployeeById,
    selectTotal: selectTotalEmployees
} = employeesAdapterGetSelectors<RootState>(state => state.employees);

export const {
    selectSearchQuery,
    selectActiveFilter,
    selectSalarySort,
    selectEmployeesPageNumber,
} = filtersSliceSelectors;

const selectEmployeesBySearch = createAppSelector(
    [selectAllEmployees, selectSearchQuery],
    (employees, searchQuery) => {
        const query = searchQuery.trim().toLocaleLowerCase('ru-RU');
        if (!query) return employees;

        const terms = query.split(/\s+/);

        return employees.filter(({ name, surname }) => {
            const fullName = `${name} ${surname}`.toLocaleLowerCase('ru-RU');
            return terms.every(term => fullName.includes(term));
        });
    }
);

const selectFilteredEmployees = createAppSelector(
    [selectEmployeesBySearch, selectActiveFilter],
    (employees, activeFilter) => {
        if (activeFilter === 'bonus') return employees.filter(employee => employee.isBonus);
        if (activeFilter === 'important') return employees.filter(employee => employee.isImportant);

        return employees;
    }
);

const selectSortedEmployees = createAppSelector(
    [selectFilteredEmployees, selectSalarySort],
    (employees, salarySort) => {
        if (salarySort === 'none') return employees;

        const direction = salarySort === 'asc' ? 1 : -1;
        return [...employees].sort((a, b) => direction * (a.salary - b.salary));
    }
);

export const selectEmployeesPage = createAppSelector(
    [selectSortedEmployees, selectEmployeesPageNumber],
    (employees, page) => paginate(employees, page, EMPLOYEES_PAGE_SIZE)
);

export const selectEmployeeHistory = createAppSelector(
    [selectEmployeeById],
    (employee) => {
        const history = employee ? getEmployeeHistory(employee) : [];
        const maxSalary = history.reduce((max, entry) => Math.max(max, entry.salary), 1);

        return { employee, history, maxSalary };
    }
);

export const selectStatistics = createAppSelector(
    [selectAllEmployees],
    (employees): Statistics => {
        const totalEmployees = employees.length;

        const totalImportantEmployees = totalEmployees && employees.filter(employee => employee.isImportant).length;

        const payrollFund = totalEmployees && employees.reduce((sum, currEmployee) => sum + currEmployee.salary, 0);

        const averageSalary = totalEmployees && Math.round(payrollFund / totalEmployees);

        return { totalEmployees, totalImportantEmployees, payrollFund, averageSalary };
    }
);
