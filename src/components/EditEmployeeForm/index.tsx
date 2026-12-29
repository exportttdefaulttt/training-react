import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { useToast } from '@/hooks/useToast';
import { updateEmployee } from '@/store/actions';
import { selectEmployeeById } from '@/store/selectors';
import type { EmployeeId } from '@/shared/employee';
import { getEmployeeFormInitialValues, type EmployeeFormValues } from '@/shared/employeeForm';

import EmployeeForm from '@/components/EmployeeForm';
import Modal from '@/components/Modal';

import './EditEmployeeForm.scss';

interface EditEmployeeFormProps {
    selectedId: EmployeeId;
    onCloseModal: () => void;
}

const EditEmployeeForm = ({ onCloseModal, selectedId }: EditEmployeeFormProps) => {

    const { showToast } = useToast();

    const employee = useAppSelector(state => selectEmployeeById(state, selectedId));
    const dispatch = useAppDispatch();

    if (!employee) return null;

    const { id, name, surname, position, salary } = employee;


    const onSubmit = (employeeForm: EmployeeFormValues) => {
        dispatch(updateEmployee(id, employeeForm));
        onCloseModal();
        showToast(
            'Изменения сохранены',
            `Данные сотрудника ${name} ${surname} успешно обновлены.`,
            'success'
        );
    };

    const onSubmitBlocked = () => {
        showToast(
            'Нет изменений',
            'Вы не внесли никаких изменений в данные сотрудника.',
            'error'
        );
    };

    const initialValues = getEmployeeFormInitialValues({ name, surname, position, salary: String(salary) });

    return (
        <Modal onClose={onCloseModal} title="Редактировать сотрудника">
            <EmployeeForm
                submitText="Сохранить изменения"
                resetText="Сбросить"
                initialValues={initialValues}
                existingSalary={salary}
                readOnlyFields={['name', 'surname']}
                onSubmit={onSubmit}
                onSubmitBlocked={onSubmitBlocked}
            />
        </Modal>
    );
};

export default EditEmployeeForm;
