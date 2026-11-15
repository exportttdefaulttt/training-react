import { createSlice, createEntityAdapter, type PayloadAction } from '@reduxjs/toolkit';
import { prepareAddEmployee, prepareUpdateEmployee } from '@/utils/employeePreparers';
import { EMPLOYEES, type Employee, type EmployeeBooleanKeys, type EmployeeId } from '@/shared/employee';

const employeesAdapter = createEntityAdapter<Employee>();

const initialState = employeesAdapter.addMany(employeesAdapter.getInitialState(), EMPLOYEES);

const employeesSlice = createSlice({
	name: 'employees',
	initialState,
	reducers: {
		addEmployee: {
			reducer: employeesAdapter.addOne,
			prepare: prepareAddEmployee,
		},
		updateEmployee: {
			reducer: employeesAdapter.updateOne,
			prepare: prepareUpdateEmployee,
		},
		removeEmployee: employeesAdapter.removeOne,
		toggleEmployeeProp: (state, action: PayloadAction<{ id: EmployeeId, prop: EmployeeBooleanKeys}>) => {
			const { id, prop } = action.payload;
			employeesAdapter.updateOne(state, {
				id,
				changes: {
					[prop]: !state.entities[id][prop]
				},
			});
		},
	},
});

export const employeesSliceActions = employeesSlice.actions;

export const employeesAdapterGetSelectors = employeesAdapter.getSelectors;

export default employeesSlice.reducer;