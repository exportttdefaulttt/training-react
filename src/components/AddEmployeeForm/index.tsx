import { useAppDispatch } from '@/store/hooks';
import { useToast } from '@/hooks/useToast';
import { addEmployee } from '@/store/actions';
import { getEmployeeFormInitialValues, type EmployeeFormValues } from '@/shared/employeeForm';

import EmployeeForm from '@/components/EmployeeForm';

import './AddEmployeeForm.scss';

const AddEmployeeForm = () => {

    const { showToast } = useToast();

    const dispatch = useAppDispatch();

    const onAdd = (employeeForm: EmployeeFormValues) => {
        dispatch(addEmployee(employeeForm));
        showToast(
            'Сотрудник успешно добавлен',
            `${employeeForm.name} ${employeeForm.surname} добавлен в список сотрудников.`,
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

    const initialValues = getEmployeeFormInitialValues();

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
