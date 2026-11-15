import { ValidationError } from 'yup';
import type { EmployeeFormFieldsErrors } from '@/shared/employee';

export const getEmployeeFormErrors = (error: ValidationError): EmployeeFormFieldsErrors => {
    const errors: EmployeeFormFieldsErrors = {};

    for (const item of error.inner) {
        const field = item.path;

        if (field && field in errors === false && item.message) {
            errors[field as keyof EmployeeFormFieldsErrors] = item.message;
        }
    }

    if (error.inner.length === 0 && error.path) {
        errors[error.path as keyof EmployeeFormFieldsErrors] = error.message;
    }

    return errors;
};