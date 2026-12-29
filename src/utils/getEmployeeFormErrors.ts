import { ValidationError } from 'yup';
import type { EmployeeFormErrors, EmployeeFormFieldName } from '@/shared/employeeForm';

export const getEmployeeFormErrors = (error: ValidationError): EmployeeFormErrors => {
    const errors: EmployeeFormErrors = {};

    for (const item of error.inner) {
        const field = item.path;

        if (field && field in errors === false && item.message) {
            errors[field as EmployeeFormFieldName] = item.message;
        }
    }

    if (error.inner.length === 0 && error.path) {
        errors[error.path as EmployeeFormFieldName] = error.message;
    }

    return errors;
};
