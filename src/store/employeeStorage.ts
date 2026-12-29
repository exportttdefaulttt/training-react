import { array, boolean, number, object, string, type ObjectSchema } from 'yup';
import type { Employee, EmployeeHistoryEntry } from '@/shared/employee';

const STORAGE_KEY = 'training-react:employees:v1';

const dateSchema = string().test({
    name: 'valid-date',
    test: value => value === undefined || Number.isFinite(Date.parse(value)),
});

const salarySchema = number().required().test({
    name: 'finite-salary',
    test: Number.isFinite,
});

const historyEntrySchema: ObjectSchema<EmployeeHistoryEntry> = object({
    recordedAt: dateSchema.required(),
    position: string().required(),
    salary: salarySchema,
});

const employeeSchema: ObjectSchema<Employee> = object({
    id: string().required(),
    name: string().required(),
    surname: string().required(),
    position: string().required(),
    salary: salarySchema,
    isBonus: boolean().required(),
    isImportant: boolean().required(),
    createdAt: dateSchema.required(),
    updatedAt: dateSchema.optional(),
    history: array().of(historyEntrySchema).optional(),
});

const employeesSchema = array().of(employeeSchema.required()).required();

export const loadEmployees = (): Employee[] => {
    if (typeof window === 'undefined') return [];

    try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === null) return [];

        return employeesSchema.validateSync(JSON.parse(saved), { strict: true });
    } catch {
        console.warn('Не удалось загрузить список сотрудников из localStorage.');
        return [];
    }
};

export const saveEmployees = (employees: readonly Employee[]) => {
    if (typeof window === 'undefined') return;

    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    } catch {
        console.warn('Не удалось сохранить список сотрудников в localStorage.');
    }
};
