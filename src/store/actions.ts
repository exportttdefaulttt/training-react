import { filtersSliceActions } from '@/store/slices/filtersSlice';
import { employeesSliceActions } from '@/store/slices/employeesSlice';

export const {
    setSearchQuery,
    setActiveFilter,
    setSalarySort,
    setEmployeesPage,
} = filtersSliceActions;

export const {
    addEmployee,
    removeEmployee,
    updateEmployee,
    toggleEmployeeProp
} = employeesSliceActions;

export type ToggleEmployeePropPayload = Parameters<typeof toggleEmployeeProp>[0];
