import type { Employee, EmployeeHistoryEntry } from '@/shared/employee';

export const getEmployeeHistory = (employee: Employee): readonly EmployeeHistoryEntry[] => {
    if (employee.history?.length) return employee.history;

    return [{
        recordedAt: employee.updatedAt ?? employee.createdAt,
        position: employee.position,
        salary: employee.salary,
    }];
};
