import * as yup from 'yup';

import type { EmployeeFormFields } from '@/shared/employee';

const MIN_SALARY = 60_000;
const MAX_SALARY = 150_000;

export const employeeFormSchema: yup.ObjectSchema<EmployeeFormFields> = yup.object(
    {
        firstName: yup
            .string()
            .trim()
            .required('Введите имя сотрудника')
            .min(2, 'Имя должно содержать не менее 2 символов')
            .max(50, 'Имя не должно превышать 50 символов'),
        lastName: yup
            .string()
            .trim()
            .required('Введите фамилию сотрудника')
            .min(2, 'Фамилия должна содержать не менее 2 символов')
            .max(50, 'Фамилия не должна превышать 50 символов'),
        position: yup
            .string()
            .trim()
            .required('Укажите должность сотрудника')
            .min(2, 'Должность должна содержать не менее 2 символов')
            .max(100, 'Должность не должна превышать 100 символов'),
        salary: yup
            .string()
            .trim()
            .required('Укажите заработную плату')
            .test(
                'valid-salary',
                'Введите корректную сумму заработной платы',
                (value) => {
                    if (!value) return true;

                    const salary = Number(value);

                    return Number.isFinite(salary);
                },
            )
            .test(
                'salary-min',
                `Минимальная заработная плата — ${MIN_SALARY.toLocaleString('ru-RU')} ₽`,
                (value) => {
                    if (!value || !Number.isFinite(Number(value))) return true;

                    return Number(value) >= MIN_SALARY;
                },
            )
            .test(
                'salary-max',
                `Максимальная заработная плата — ${MAX_SALARY.toLocaleString('ru-RU')} ₽`,
                (value) => {
                    if (!value || !Number.isFinite(Number(value))) return true;

                    return Number(value) <= MAX_SALARY;
                },
            ),
    }
);