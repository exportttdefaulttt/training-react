export interface EmployeeHistoryEntry {
    recordedAt: string;
    position: string;
    salary: number;
}

export interface Employee {
    id: string;
    name: string;
    surname: string;
    position: string;
    salary: number;
    isBonus: boolean;
    isImportant: boolean;
    createdAt: string;
    updatedAt?: string;
    history?: EmployeeHistoryEntry[];
}

export type EmployeeId = Employee['id'];
