import { createAppSelector } from '@/store/helpers';
import { filtersSliceSelectors } from '@/store/slices/filtersSlice';
import { employeesAdapterGetSelectors } from '@/store/slices/employeesSlice';

import type { RootState } from '@/store';
import type { Statistics } from '@/shared/statistics';

export const {
    selectAll: selectAllEmployees,
    selectById: selectEmployeeById,
    selectTotal: selectTotalEmployees
} = employeesAdapterGetSelectors<RootState>(state => state.employees);

export const {
    selectSearchQuery,
    selectActiveFilter,
    selectSalarySort
} = filtersSliceSelectors;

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