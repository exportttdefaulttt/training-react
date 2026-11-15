import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { useToast } from '@/hooks/useToast';
import { updateEmployee } from '@/store/actions';
import { selectEmployeeById } from '@/store/selectors';
import { getInitialValuesEmployeeForm } from '@/shared/employee';
import type { EmployeeId, EmployeeFormFields } from '@/shared/employee';

import EmployeeForm from '@/components/EmployeeForm';
import Modal from '@/components/Modal';

import './EditEmployeeForm.scss';

interface EditEmployeeFormProps {
    selectedId: EmployeeId;
    onCloseModal: () => void;
}

const EditEmployeeForm = ({ onCloseModal, selectedId }: EditEmployeeFormProps) => {

    const { showToast } = useToast();

    const { 
        id, 
        firstName,
        lastName,
        position,
        salary
    } = useAppSelector(state => selectEmployeeById(state, selectedId));

    const dispatch = useAppDispatch();

    const onSubmit = (employeeForm: EmployeeFormFields) => {
        dispatch(updateEmployee(id, employeeForm));
        onCloseModal();
        showToast(
            'Изменения сохранены',
            `Данные сотрудника ${firstName} ${lastName} успешно обновлены.`,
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

    const initialValues = getInitialValuesEmployeeForm({ firstName, lastName, position, salary: String(salary) });

    return (
        <Modal onClose={onCloseModal} title="Редактировать сотрудника">
            <EmployeeForm
                submitText="Сохранить изменения"
                resetText="Сбросить"
                initialValues={initialValues}
                readOnlyFields={['firstName', 'lastName']}
                onSubmit={onSubmit}
                onSubmitBlocked={onSubmitBlocked}
            />
        </Modal>
    );
};

export default EditEmployeeForm;