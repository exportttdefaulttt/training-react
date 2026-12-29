import { createListenerMiddleware } from '@reduxjs/toolkit';
import type { RootState } from '@/store';
import { setEmployeesPage } from '@/store/actions';
import { saveEmployees } from '@/store/employeeStorage';
import { selectAllEmployees, selectEmployeesPage, selectEmployeesPageNumber } from '@/store/selectors';

export const listenerMiddleware = createListenerMiddleware();

const startListening = listenerMiddleware.startListening.withTypes<RootState>();

startListening({
    predicate: (_, current, previous) => current.employees !== previous.employees,
    effect: (_, { getState }) => {
        saveEmployees(selectAllEmployees(getState()));
    },
});

startListening({
    predicate: (_, current, previous) =>
        current.employees !== previous.employees && selectEmployeesPageNumber(current) > 1,
    effect: (_, { dispatch, getState }) => {
        const state = getState();
        const { page } = selectEmployeesPage(state);

        if (page !== selectEmployeesPageNumber(state)) {
            dispatch(setEmployeesPage(page));
        }
    },
});
