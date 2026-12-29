import { useState, useCallback } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectEmployeesPage, selectTotalEmployees } from '@/store/selectors';
import {
    removeEmployee,
    setEmployeesPage,
    toggleEmployeeProp,
    type ToggleEmployeePropPayload,
} from '@/store/actions';
import type { EmployeeId } from '@/shared/employee';

import EmptyListEmployees from '@/components/EmptyListEmployees';
import EmployeeCard from '@/components/EmployeeCard';
import EditEmployeeForm from '@/components/EditEmployeeForm';
import EmployeeHistoryModal from '@/components/EmployeeHistoryModal';
import Pagination from '@/components/Pagination';

import './EmployeesList.scss';

interface EmployeeDialog {
    type: 'edit' | 'history';
    employeeId: EmployeeId;
}

const EmployeesList = () => {

    const [dialog, setDialog] = useState<EmployeeDialog | null>(null);

    const { items: employees, page, pageCount, totalCount } = useAppSelector(selectEmployeesPage);
    const totalEmployees = useAppSelector(selectTotalEmployees);

    const dispatch = useAppDispatch();

    const onRemove = useCallback((id: EmployeeId) => {
        dispatch(removeEmployee(id));
    }, [dispatch]);

    const onToggle = useCallback((payload: ToggleEmployeePropPayload) => {
        dispatch(toggleEmployeeProp(payload));
    }, [dispatch]);

    const onOpenEdit = useCallback((employeeId: EmployeeId) => {
        setDialog({ type: 'edit', employeeId });
    }, []);

    const onOpenHistory = useCallback((employeeId: EmployeeId) => {
        setDialog({ type: 'history', employeeId });
    }, []);

    const closeDialog = () => setDialog(null);

    const elements = employees.map((employee) => (
        <EmployeeCard
            key={employee.id}
            {...employee}
            onRemove={onRemove}
            onToggle={onToggle}
            onOpenEdit={onOpenEdit}
            onOpenHistory={onOpenHistory}
        />
    ));

    return (
        <>
            {employees.length > 0 ? (
                <section className="employees-list">
                    {elements}
                    <Pagination
                        page={page}
                        pageCount={pageCount}
                        visibleCount={employees.length}
                        totalCount={totalCount}
                        ariaLabel="Страницы списка сотрудников"
                        onPageChange={nextPage => dispatch(setEmployeesPage(nextPage))}
                    />
                </section>
            ) : (
                <EmptyListEmployees totalEmployees={totalEmployees} />
            )}
            {dialog?.type === 'edit' && (
                <EditEmployeeForm key={dialog.employeeId} onCloseModal={closeDialog} selectedId={dialog.employeeId} />
            )}
            {dialog?.type === 'history' && (
                <EmployeeHistoryModal
                    key={dialog.employeeId}
                    employeeId={dialog.employeeId}
                    onClose={closeDialog}
                />
            )}
        </>
    );
}
 
export default EmployeesList;
