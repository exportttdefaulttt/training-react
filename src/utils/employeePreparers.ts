import { nanoid, type Update } from '@reduxjs/toolkit';
import type { Employee, EmployeeId, EmployeeFormFields } from '@/shared/employee';

type PreparePayload<T> = {
    payload: T;
}


export const prepareAddEmployee = (employeeForm: EmployeeFormFields): PreparePayload<Employee> => ({
    payload: {
        id: nanoid(),
        ...employeeForm,
        salary: Number(employeeForm.salary),
        isBonus: false,
        isImportant: false,
        createdAt: new Date().toISOString(),
    }
});

export const prepareUpdateEmployee = (id: EmployeeId, employeeForm: EmployeeFormFields): PreparePayload<Update<Employee, EmployeeId>> => ({
    payload: {
        id,
        changes: {
            ...employeeForm,
            salary: Number(employeeForm.salary),
            updatedAt: new Date().toISOString(),
        },
    }
});