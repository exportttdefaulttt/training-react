import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { SearchQuery, ActiveFilter, SalarySort } from '@/shared/filters';

interface FiltersState {
    searchQuery: SearchQuery;
    activeFilter: ActiveFilter;
    salarySort: SalarySort;
}

const initialState: FiltersState = {
    searchQuery: '',
    activeFilter: 'all',
    salarySort: 'none',
};

const filtersSlice = createSlice({
	name: 'filters',
	initialState,
	reducers: {
        setSearchQuery: (state, action: PayloadAction<SearchQuery>) => {
            state.searchQuery = action.payload;
        },
        setSalarySort: (state, action: PayloadAction<SalarySort>) => {
            state.salarySort = action.payload;
        },
        setActiveFilter: (state, action: PayloadAction<ActiveFilter>) => {
            state.activeFilter = action.payload;
        },
    },
    selectors: {
        selectSearchQuery: (state) => state.searchQuery,
        selectActiveFilter: (state) => state.activeFilter,
        selectSalarySort: (state) => state.salarySort,
    },
});

export const filtersSliceActions = filtersSlice.actions;

export const filtersSliceSelectors = filtersSlice.selectors;

export default filtersSlice.reducer;