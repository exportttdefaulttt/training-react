import { Users, SearchX } from 'lucide-react';

import './EmptyListEmployees.scss';

interface EmptyListEmployeesProps {
    totalEmployees: number;
}

const EmptyListEmployees = ({ totalEmployees }: EmptyListEmployeesProps) => {

    const isEmpty = !totalEmployees;

    const icon = isEmpty 
        ? <Users size={48} strokeWidth={1.8} /> 
        : <SearchX size={48} strokeWidth={1.8} />;

    const title = isEmpty 
        ? 'Пока нет сотрудников' 
        : 'Ничего не найдено';

    const description = isEmpty 
        ? 'Добавьте первого сотрудника, чтобы начать работу' 
        : 'Попробуйте изменить фильтры или поисковый запрос';

    return (
        <div className="empty-list-employees">
           {icon}
            <h3 className="empty-list-employees__title">{title}</h3>
            <p className="empty-list-employees__description">{description}</p>
        </div>
    );
};

export default EmptyListEmployees;