import { useAppDispatch } from '@/store/hooks';
import { useToast } from '@/hooks/useToast';
import { addEmployee } from '@/store/actions';
import { getInitialValuesEmployeeForm } from '@/shared/employee';
import type { EmployeeFormFields } from '@/shared/employee';

import EmployeeForm from '@/components/EmployeeForm';

import './AddEmployeeForm.scss';

const AddEmployeeForm = () => {

    const { showToast } = useToast();

    const dispatch = useAppDispatch();

    const onAdd = (employeeForm: EmployeeFormFields) => {
        dispatch(addEmployee(employeeForm));
        showToast(
            'Сотрудник успешно добавлен',
            `${employeeForm.firstName} ${employeeForm.lastName} добавлен в список сотрудников.`,
            'success'
        );
    };

    const onSubmitBlocked = () => {
        showToast(
            'Заполните форму',
            'Все поля обязательны к заполнению.',
            'error'
        );
    };    

    const initialValues = getInitialValuesEmployeeForm();

    return (
        <section className="add-employee-form">
            <h2 className="add-employee-form__title">Добавить сотрудника</h2>
            <p className="add-employee-form__description">Заполните данные нового сотрудника</p>
            <EmployeeForm
                submitText="Добавить сотрудника"
                resetText="Очистить"
                initialValues={initialValues}
                onSubmit={onAdd}
                onSubmitBlocked={onSubmitBlocked}
            />
        </section>
    );
};

export default AddEmployeeForm;