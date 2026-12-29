import { configureStore } from '@reduxjs/toolkit';
import { loadEmployees } from '@/store/employeeStorage';
import { listenerMiddleware } from '@/store/listener';
import { employeesReducer, filtersReducer } from '@/store/reducers';
import { createEmployeesState } from '@/store/slices/employeesSlice';

export const store = configureStore({
    reducer: {
        employees: employeesReducer,
        filters: filtersReducer,
    },
    preloadedState: {
        employees: createEmployeesState(loadEmployees()),
    },
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware().prepend(listenerMiddleware.middleware),
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
