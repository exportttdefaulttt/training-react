import EmployeeSearch from '@/components/EmployeeSearch';
import EmployeeFilters from '@/components/EmployeeFilters';
import EmployeeSalarySort from '@/components/EmployeeSalarySort';

import './EmployeesToolbar.scss';

const EmployeesToolbar = () => {

    return (
        <section className="employees-toolbar">
            <h2 className="employees-toolbar__title">Найти сотрудника</h2>
            <EmployeeSearch />
            <div className="employees-toolbar__controls">
                <EmployeeFilters />
                <EmployeeSalarySort />
            </div>
        </section>
    );
};
 
export default EmployeesToolbar;