import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectSalarySort } from '@/store/selectors';
import { setSalarySort } from '@/store/actions';
import { ArrowDown, ArrowUp } from 'lucide-react';

import './EmployeeSalarySort.scss';

const EmployeeSalarySort = () => {
    const sortBy = useAppSelector(selectSalarySort);

    const dispatch = useAppDispatch();

    const handleSort = (direction: 'asc' | 'desc') => {
        dispatch(setSalarySort(sortBy === direction ? 'none' : direction));
    };

    const sortLabel =
    sortBy === 'asc'
        ? 'Зарплата: по возрастанию'
        : sortBy === 'desc'
          ? 'Зарплата: по убыванию'
          : 'Сортировать по зарплате';
          
    return (
        <div className="employee-salary-sort">
            <span className="employee-salary-sort__label">
                {sortLabel}
            </span>

            <div className="employee-salary-sort__controls">
                <button
                    type="button"
                    className={`employee-salary-sort__button ${
                        sortBy === 'asc'
                            ? 'active'
                            : ''
                    }`}
                    aria-label="Сортировать по возрастанию зарплаты"
                    aria-pressed={sortBy === 'asc'}
                    onClick={() => handleSort('asc')}
                >
                    <ArrowUp size={18} aria-hidden="true" />
                </button>

                <button
                    type="button"
                    className={`employee-salary-sort__button ${
                        sortBy === 'desc'
                            ? 'active'
                            : ''
                    }`}
                    aria-label="Сортировать по убыванию зарплаты"
                    aria-pressed={sortBy === 'desc'}
                    onClick={() => handleSort('desc')}
                >
                    <ArrowDown size={18} aria-hidden="true" />
                </button>
            </div>
        </div>
    );
};

export default EmployeeSalarySort;