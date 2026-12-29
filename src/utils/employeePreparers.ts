import { nanoid } from '@reduxjs/toolkit';
import type { Employee, EmployeeId } from '@/shared/employee';
import type { EmployeeFormValues } from '@/shared/employeeForm';

type PreparePayload<T> = {
    payload: T;
}


export const prepareAddEmployee = (employeeForm: EmployeeFormValues): PreparePayload<Employee> => {
    const salary = Number(employeeForm.salary);
    const createdAt = new Date().toISOString();

    return {
        payload: {
            id: nanoid(),
            ...employeeForm,
            salary,
            isBonus: false,
            isImportant: false,
            createdAt,
            history: [{ recordedAt: createdAt, position: employeeForm.position, salary }],
        },
    };
};

export const prepareUpdateEmployee = (id: EmployeeId, employeeForm: EmployeeFormValues) => ({
    payload: {
        id,
        changes: {
            ...employeeForm,
            salary: Number(employeeForm.salary),
            updatedAt: new Date().toISOString(),
        },
    }
});
