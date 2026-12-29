import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { EmployeeFilter, SalarySort } from '@/shared/filters';

interface FiltersState {
    searchQuery: string;
    activeFilter: EmployeeFilter;
    salarySort: SalarySort;
    employeesPage: number;
}

const initialState: FiltersState = {
    searchQuery: '',
    activeFilter: 'all',
    salarySort: 'none',
    employeesPage: 1,
};

const filtersSlice = createSlice({
	name: 'filters',
	initialState,
	reducers: {
        setSearchQuery: (state, action: PayloadAction<string>) => {
            if (state.searchQuery === action.payload) return;

            state.searchQuery = action.payload;
            state.employeesPage = 1;
        },
        setSalarySort: (state, action: PayloadAction<SalarySort>) => {
            if (state.salarySort === action.payload) return;

            state.salarySort = action.payload;
            state.employeesPage = 1;
        },
        setActiveFilter: (state, action: PayloadAction<EmployeeFilter>) => {
            if (state.activeFilter === action.payload) return;

            state.activeFilter = action.payload;
            state.employeesPage = 1;
        },
        setEmployeesPage: (state, action: PayloadAction<number>) => {
            state.employeesPage = action.payload;
        },
    },
    selectors: {
        selectSearchQuery: (state) => state.searchQuery,
        selectActiveFilter: (state) => state.activeFilter,
        selectSalarySort: (state) => state.salarySort,
        selectEmployeesPageNumber: (state) => state.employeesPage,
    },
});

export const filtersSliceActions = filtersSlice.actions;

export const filtersSliceSelectors = filtersSlice.selectors;

export default filtersSlice.reducer;
