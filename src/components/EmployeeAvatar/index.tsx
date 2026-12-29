import type { Employee } from '@/shared/employee';

import './EmployeeAvatar.scss';

type EmployeeAvatarProps = Pick<Employee, 'name' | 'surname'>;

const EmployeeAvatar = ({ name, surname }: EmployeeAvatarProps) => (
    <span className="employee-avatar" aria-hidden="true">
        {name.trim().charAt(0)}{surname.trim().charAt(0)}
    </span>
);

export default EmployeeAvatar;
