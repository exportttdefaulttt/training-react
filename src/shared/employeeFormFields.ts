import type { HTMLInputTypeAttribute } from 'react';
import type { EmployeeFormFieldsName } from './employee';

type EmployeeFormFieldConfig = {
    name: EmployeeFormFieldsName;
    label: string;
    type: HTMLInputTypeAttribute;
}

export const EMPLOYEE_FORM_FIELDS: EmployeeFormFieldConfig[] = [
    { name: 'firstName', label: 'Имя', type: 'text' },
    { name: 'lastName', label: 'Фамилия', type: 'text' },
    { name: 'position', label: 'Должность', type: 'text' },
    { name: 'salary', label: 'Заработная плата', type: 'number' },
];