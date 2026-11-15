import { memo } from 'react';
import { Award, CalendarDays, History, Pencil, Star, Trash2 } from 'lucide-react';
import { formatMoney, formatDate } from '@/utils/formatters';
import clsx from 'clsx';

import type { Employee, EmployeeId } from '@/shared/employee';
import type { ToggleEmployeePropPayload } from '@/store/actions';

import './EmployeeCard.scss';

interface EmployeeCardProps extends Employee {
    onRemove: (id: EmployeeId) => void;
    onToggle: (payload: ToggleEmployeePropPayload) => void;
    onOpenModal: (id: EmployeeId) => void;
}

const EmployeeCard = memo(({
    id,
    firstName,
    lastName,
    position,
    salary,
    isBonus,
    isImportant,
    createdAt,
    updatedAt,
    onRemove,
    onToggle,
    onOpenModal,
}: EmployeeCardProps) => {
    const articleClasses = clsx(
        'employee-card',
        isBonus && 'employee-card_bonus',
        isImportant && 'employee-card_important',
    );

    const initials = `${firstName[0]}${lastName[0]}`;

    return (
        <article className={articleClasses}>
            <div className="employee-card__identity">
                <div className="employee-card__avatar">
                    {initials}
                </div>

                <div className="employee-card__info">
                    <h3 className="employee-card__name">
                        {firstName} {lastName}
                    </h3>

                    <p className="employee-card__position">
                        {position}
                    </p>

                    <div className="employee-card__meta">
                        <span className="employee-card__meta-item">
                            <CalendarDays />
                            <span>{formatDate(createdAt)}</span>
                        </span>

                        {updatedAt && (
                            <span className="employee-card__meta-item">
                                <History />
                                <span>{formatDate(updatedAt, { showTime: true })}</span>
                            </span>
                        )}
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
                        onClick={() => onOpenModal(id)}
                        className="edit"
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