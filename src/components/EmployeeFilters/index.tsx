import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setActiveFilter } from '@/store/actions';
import { selectActiveFilter } from '@/store/selectors';
import clsx from 'clsx';
import { FILTER_BUTTONS } from '@/shared/filters';

import './EmployeeFilters.scss';

const EmployeeFilters = () => {

    const activeFilter = useAppSelector(selectActiveFilter);

    const dispatch = useAppDispatch();

    const buttons = FILTER_BUTTONS.map(button => {
        const isActive = button.value === activeFilter;
        const classNames = clsx('employee-filters__button', isActive && 'active');

        return (
            <button key={button.value} type="button" className={classNames} onClick={() => dispatch(setActiveFilter(button.value))}>
                {button.label}
            </button>
        );
    });

    return (
        <div className="employee-filters">
            {buttons}
        </div>
    );
};
 
export default EmployeeFilters;
