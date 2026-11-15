import { useState, useEffect } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { setSearchQuery } from '@/store/actions';
import { Search, X } from 'lucide-react';

import './EmployeeSearch.scss';

const EmployeeSearch = () => {

    const [value, setValue] = useState('');

    const dispatch = useAppDispatch();

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            dispatch(setSearchQuery(value));
        }, 1500);

        return () => {
            clearTimeout(timeoutId);
        }
    }, [dispatch, value]);

    return (
        <div className="employee-search">
            <Search className="employee-search__icon" />
            <input className="employee-search__input" value={value} onChange={(event) => setValue(event.target.value)} type="text" placeholder="Введите имя сотрудника" />
            {
                value && (
                    <button onClick={() => setValue('')} type="button" className="employee-search__clear-btn" aria-label="Очистить поиск">
                        <X />
                    </button>
                )
            }
        </div>
    );
};
 
export default EmployeeSearch;