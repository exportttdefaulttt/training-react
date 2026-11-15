import { useRef, useState, type ChangeEvent, type SubmitEvent } from 'react';
import { ValidationError } from 'yup';
import { EMPLOYEE_FORM_FIELDS } from '@/shared/employeeFormFields';
import type { EmployeeFormFields, EmployeeFormFieldsErrors } from '@/shared/employee';
import EmployeeTextFieldForm from '@/components/EmployeeTextFieldForm';
import { employeeFormSchema } from '@/utils/employeeFormSchema';
import { getEmployeeFormErrors } from '@/utils/getEmployeeFormErrors';

import './EmployeeForm.scss';

interface EmployeeFormProps {
    submitText: string;
    resetText: string;
    onSubmit: (employeeForm: EmployeeFormFields) => void;
    onSubmitBlocked?: () => void;
    initialValues: EmployeeFormFields;
    readOnlyFields?: (keyof EmployeeFormFields)[];
}

const isFormUnchanged = (
    currentValues: EmployeeFormFields,
    initialValues: EmployeeFormFields
): boolean => {
    return (Object.keys(currentValues) as (keyof EmployeeFormFields)[])
        .every(key => currentValues[key].trim() === initialValues[key].trim());
};

const EmployeeForm = ({
    submitText,
    resetText,
    initialValues,
    readOnlyFields,
    onSubmit,
    onSubmitBlocked,
}: EmployeeFormProps) => {

    const [employeeForm, setEmployeeForm] = useState<EmployeeFormFields>(
        () => ({ ...initialValues })
    );

    const [employeeFormErrors, setEmployeeFormErrors] = useState<EmployeeFormFieldsErrors>({});

    const hasNotifiedBlockedSubmit = useRef(false);

    const notifyBlockedSubmission = () => {
        if (hasNotifiedBlockedSubmit.current) return;

        hasNotifiedBlockedSubmit.current = true;
        onSubmitBlocked?.();
    };

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const fieldName = event.target.name as keyof EmployeeFormFields;

        setEmployeeForm(form => ({
            ...form,
            [fieldName]: event.target.value,
        }));

        hasNotifiedBlockedSubmit.current = false;

        if (employeeFormErrors[fieldName]) {
            setEmployeeFormErrors(errors => ({
                ...errors,
                [fieldName]: undefined,
            }));
        }
    };

    const handleReset = () => {
        setEmployeeForm({ ...initialValues });
        setEmployeeFormErrors({});
        hasNotifiedBlockedSubmit.current = false;
    };

    const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (onSubmitBlocked && isFormUnchanged(employeeForm, initialValues)) {
            notifyBlockedSubmission();
            return;
        }

        try {
            employeeFormSchema.validateSync(employeeForm, {
                abortEarly: false,
            });
        } catch (error) {
            if (error instanceof ValidationError) {
                setEmployeeFormErrors(getEmployeeFormErrors(error));
                return;
            }

            throw error;
        }

        onSubmit(employeeForm);
        handleReset();
    };

    return (
        <form onSubmit={handleSubmit} className="employee-form">
            {EMPLOYEE_FORM_FIELDS.map(field => (
                <EmployeeTextFieldForm
                    key={field.name}
                    label={field.label}
                    name={field.name}
                    type={field.type}
                    value={employeeForm[field.name]}
                    error={employeeFormErrors[field.name]}
                    readOnly={readOnlyFields?.includes(field.name)}
                    onChange={handleChange}
                />
            ))}

            <div className="employee-form__actions">
                <button
                    type="button"
                    className="employee-form__reset-btn"
                    onClick={handleReset}
                >
                    {resetText}
                </button>

                <button type="submit" className="employee-form__submit-btn">
                    {submitText}
                </button>
            </div>
        </form>
    );
};

export default EmployeeForm;