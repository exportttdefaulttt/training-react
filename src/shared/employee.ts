type BooleanKeys<T> = {
    [P in keyof T]-?: T[P] extends boolean ? P : never;
}[keyof T];

export interface Employee {
    id: string;
    firstName: string;
    lastName: string;
    position: string;
    salary: number;
    isBonus: boolean;
    isImportant: boolean;
    createdAt: string;
    updatedAt?: string;
}

export type EmployeeFormFieldsName = Extract<keyof Employee, 'firstName' | 'lastName' | 'position' | 'salary'>;

export type EmployeeId = Employee['id'];

export type EmployeeFormFields = Record<EmployeeFormFieldsName, string>;

export type EmployeeFormFieldsErrors = Partial<EmployeeFormFields>;

export type EmployeeBooleanKeys = BooleanKeys<Employee>;

export const EMPLOYEES: Employee[] = [
    { 
        id: '1', firstName: 'Леонид', lastName: 'Филоненко', position: 'Программист', 
        salary: 60000, isBonus: true, isImportant: false, createdAt: new Date().toISOString(),
    },
    { 
        id: '2', firstName: 'Никита', lastName: 'Николаев', position: 'Дизайнер', 
        salary: 120000, isBonus: false, isImportant: true, createdAt: new Date().toISOString(),
    },
    { 
        id: '3', firstName: 'Амат', lastName: 'Муразян', position: 'Экономист', 
        salary: 50000, isBonus: false, isImportant: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    },
];

export const getInitialValuesEmployeeForm = (values?: EmployeeFormFields): EmployeeFormFields => ({
    firstName: values?.firstName ?? '',
    lastName: values?.lastName ?? '',
    position: values?.position ?? '',
    salary: values?.salary ?? '',   
});