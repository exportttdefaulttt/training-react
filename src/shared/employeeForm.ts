import type { HTMLInputTypeAttribute } from 'react';
import type { Employee } from '@/shared/employee';

export type EmployeeFormFieldName = keyof Pick<Employee, 'name' | 'surname' | 'position' | 'salary'>;

export type EmployeeFormValues = Record<EmployeeFormFieldName, string>;

export type EmployeeFormErrors = Partial<Record<EmployeeFormFieldName, string>>;

type EmployeeFormFieldConfig = {
    name: EmployeeFormFieldName;
    label: string;
    type: HTMLInputTypeAttribute;
};

export const EMPLOYEE_FORM_FIELDS: EmployeeFormFieldConfig[] = [
    { name: 'name', label: 'Имя', type: 'text' },
    { name: 'surname', label: 'Фамилия', type: 'text' },
    { name: 'position', label: 'Должность', type: 'text' },
    { name: 'salary', label: 'Заработная плата', type: 'number' },
];

export const getEmployeeFormInitialValues = (values?: EmployeeFormValues): EmployeeFormValues => ({
    name: values?.name ?? '',
    surname: values?.surname ?? '',
    position: values?.position ?? '',
    salary: values?.salary ?? '',
});

export const isFormUnchanged = (
    currentValues: EmployeeFormValues,
    initialValues: EmployeeFormValues
): boolean => {
    return (Object.keys(currentValues) as EmployeeFormFieldName[])
        .every(key => currentValues[key].trim() === initialValues[key].trim());
};