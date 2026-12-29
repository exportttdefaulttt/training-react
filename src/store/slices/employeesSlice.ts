import { createSlice, createEntityAdapter, type PayloadAction } from '@reduxjs/toolkit';
import { getEmployeeHistory } from '@/utils/employeeHistory';
import { prepareAddEmployee, prepareUpdateEmployee } from '@/utils/employeePreparers';
import type { Employee, EmployeeId } from '@/shared/employee';

type EmployeeToggleableField = 'isBonus' | 'isImportant';
type UpdateEmployeePayload = ReturnType<typeof prepareUpdateEmployee>['payload'];

const employeesAdapter = createEntityAdapter<Employee>();

export const createEmployeesState = (employees: readonly Employee[] = []) =>
	employeesAdapter.getInitialState({}, employees);

const employeesSlice = createSlice({
	name: 'employees',
	initialState: createEmployeesState(),
	reducers: {
		addEmployee: {
			reducer: employeesAdapter.addOne,
			prepare: prepareAddEmployee,
		},
		updateEmployee: {
			reducer: (state, { payload }: PayloadAction<UpdateEmployeePayload>) => {
				const { id, changes } = payload;
				const employee = state.entities[id];

				if (!employee) return;

				const { position, salary, updatedAt } = changes;
				if (employee.position === position && employee.salary === salary) {
					employeesAdapter.updateOne(state, payload);
					return;
				}

				const history = [
					...getEmployeeHistory(employee),
					{ recordedAt: updatedAt, position, salary },
				];

				employeesAdapter.updateOne(state, { id, changes: { ...changes, history } });
			},
			prepare: prepareUpdateEmployee,
		},
		removeEmployee: employeesAdapter.removeOne,
		toggleEmployeeProp: (state, action: PayloadAction<{ id: EmployeeId; prop: EmployeeToggleableField }>) => {
			const { id, prop } = action.payload;
			const employee = state.entities[id];

			if (!employee) return;

			employeesAdapter.updateOne(state, {
				id,
				changes: {
					[prop]: !employee[prop]
				},
			});
		},
	},
});

export const employeesSliceActions = employeesSlice.actions;

export const employeesAdapterGetSelectors = employeesAdapter.getSelectors;

export default employeesSlice.reducer;
