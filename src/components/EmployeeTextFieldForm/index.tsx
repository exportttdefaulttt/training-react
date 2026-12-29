import clsx from 'clsx';
import { useId, type ChangeEventHandler, type HTMLInputTypeAttribute } from 'react';

import './EmployeeTextFieldForm.scss';

interface EmployeeTextFieldProps {
    label: string;
    name: string;
    type: HTMLInputTypeAttribute;
    value: string;
    error: string | undefined;
    readOnly?: boolean;
    onChange: ChangeEventHandler<HTMLInputElement>;
}

const EmployeeTextFieldForm = ({ label, name, type, value, error, readOnly, onChange }: EmployeeTextFieldProps) => {
    const inputId = useId();

    return (
        <div className="employee-text-field-form">
            <label className="employee-text-field-form__label" htmlFor={inputId}>
                {label}
            </label>

            <input
                className={clsx('employee-text-field-form__input', error && 'error')}
                id={inputId}
                name={name}
                type={type}
                value={value}
                readOnly={readOnly}
                onChange={onChange}
            />

            {error && (
                <span className="employee-text-field-form__error-msg">
                    {error}
                </span>
            )}
        </div>
    );
};

export default EmployeeTextFieldForm;
