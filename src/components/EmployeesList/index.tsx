import { useState, useCallback } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectAllEmployees, selectTotalEmployees } from '@/store/selectors';
import { removeEmployee, toggleEmployeeProp, type ToggleEmployeePropPayload } from '@/store/actions';
import type { EmployeeId } from '@/shared/employee';

import EmptyListEmployees from '@/components/EmptyListEmployees';
import EmployeeCard from '@/components/EmployeeCard';
import EditEmployeeForm from '@/components/EditEmployeeForm';

import './EmployeesList.scss';

const EmployeesList = () => {

    const [isOpenModal, setIsOpenModal] = useState(false);
    const [selectedId, setSelectedId] = useState<EmployeeId>('');

    const employees = useAppSelector(selectAllEmployees);
    const totalEmployees = useAppSelector(selectTotalEmployees);

    const dispatch = useAppDispatch();

    const onRemove = useCallback((id: EmployeeId) => {
        dispatch(removeEmployee(id));
    }, [dispatch]);

    const onToggle = useCallback((payload: ToggleEmployeePropPayload) => {
        dispatch(toggleEmployeeProp(payload));
    }, [dispatch]);

    const onOpenModal = useCallback((id: EmployeeId) => {
        setIsOpenModal(true);
        setSelectedId(id);
    }, []);

    const onCloseModal = () => {
        setIsOpenModal(false);
        setSelectedId('');
    };

    if (!employees.length) {
        return <EmptyListEmployees totalEmployees={totalEmployees} />;
    }

    const elements = employees.map((employee) => (
        <EmployeeCard
            key={employee.id}
            {...employee}
            onRemove={onRemove}
            onToggle={onToggle}
            onOpenModal={onOpenModal}
        />
    ));

    return (
        <>
            <section className="employees-list">
                {elements}
            </section>
            { isOpenModal && <EditEmployeeForm onCloseModal={onCloseModal} selectedId={selectedId} /> }
        </>
    );
}
 
export default EmployeesList;