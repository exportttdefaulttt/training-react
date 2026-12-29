import { memo } from 'react';
import { Award, CalendarDays, History, Pencil, Star, Trash2 } from 'lucide-react';
import { formatMoney, formatDate } from '@/utils/formatters';
import clsx from 'clsx';

import type { Employee, EmployeeId } from '@/shared/employee';
import type { ToggleEmployeePropPayload } from '@/store/actions';

import EmployeeAvatar from '@/components/EmployeeAvatar';

import './EmployeeCard.scss';

interface EmployeeCardProps extends Employee {
    onRemove: (id: EmployeeId) => void;
    onToggle: (payload: ToggleEmployeePropPayload) => void;
    onOpenEdit: (id: EmployeeId) => void;
    onOpenHistory: (id: EmployeeId) => void;
}

const EmployeeCard = memo(({
    id,
    name,
    surname,
    position,
    salary,
    isBonus,
    isImportant,
    createdAt,
    onRemove,
    onToggle,
    onOpenEdit,
    onOpenHistory,
}: EmployeeCardProps) => {
    const articleClasses = clsx(
        'employee-card',
        isBonus && 'employee-card_bonus',
        isImportant && 'employee-card_important',
    );

    return (
        <article className={articleClasses}>
            <div className="employee-card__identity">
                <EmployeeAvatar name={name} surname={surname} />

                <div className="employee-card__info">
                    <h3 className="employee-card__name">
                        {name} {surname}
                    </h3>

                    <p className="employee-card__position">
                        {position}
                    </p>

                    <div className="employee-card__meta">
                        <span className="employee-card__meta-item">
                            <CalendarDays />
                            <span>{formatDate(createdAt)}</span>
                        </span>

                        <button
                            type="button"
                            className="employee-card__history"
                            aria-haspopup="dialog"
                            onClick={() => onOpenHistory(id)}
                        >
                            <History size={14} aria-hidden="true" />
                            Показать изменения
                        </button>
                    </div>
                </div>
            </div>

            <div className="employee-card__aside">
                <div className="employee-card__salary-box">
                    <span className="employee-card__salary-label">
                        Зарплата
                    </span>

                    <span className="employee-card__salary-value">
                        {formatMoney(salary)}
                    </span>
                </div>

                <div className="employee-card__actions">
                    <button
                        type="button"
                        onClick={() => onToggle({ id, prop: 'isBonus' })}
                        className="reward"
                    >
                        <Award />
                    </button>

                    <button
                        type="button"
                        onClick={() => onToggle({ id, prop: 'isImportant' })}
                        className="star"
                    >
                        <Star />
                    </button>

                    <button
                        type="button"
                        onClick={() => onOpenEdit(id)}
                        className="edit"
                        aria-label="Редактировать сотрудника"
                        aria-haspopup="dialog"
                    >
                        <Pencil />
                    </button>

                    <button
                        type="button"
                        onClick={() => onRemove(id)}
                        className="delete"
                    >
                        <Trash2 />
                    </button>
                </div>
            </div>
        </article>
    );
});

export default EmployeeCard;
