import type { EmployeeId } from '@/shared/employee';
import { usePagination } from '@/hooks/usePagination';
import { useAppSelector } from '@/store/hooks';
import { selectEmployeeHistory } from '@/store/selectors';
import { formatDate, formatMoney } from '@/utils/formatters';

import EmployeeAvatar from '@/components/EmployeeAvatar';
import Modal from '@/components/Modal';
import Pagination from '@/components/Pagination';

import './EmployeeHistoryModal.scss';

const HISTORY_PAGE_SIZE = 4;

interface EmployeeHistoryModalProps {
    employeeId: EmployeeId;
    onClose: () => void;
}

const EmployeeHistoryModal = ({ employeeId, onClose }: EmployeeHistoryModalProps) => {
    const { employee, history, maxSalary } = useAppSelector(state =>
        selectEmployeeHistory(state, employeeId)
    );
    const { items: entries, page, pageCount, totalCount, startIndex, setPage } =
        usePagination(history, HISTORY_PAGE_SIZE);

    if (!employee) return null;

    const { name, surname, position } = employee;

    return (
        <Modal title="История изменений" onClose={onClose}>
            <div className="employee-history">
                <header className="employee-history__profile">
                    <EmployeeAvatar name={name} surname={surname} />
                    <div className="employee-history__identity">
                        <h3>{name} {surname}</h3>
                        <p>{position}</p>
                    </div>
                </header>

                <section className="employee-history__chart">
                    <h3>Зарплата и должность</h3>
                    <ol className="employee-history__entries" role="list">
                        {entries.map((entry, index) => (
                            <li className="employee-history__entry" key={`${entry.recordedAt}-${startIndex + index}`}>
                                <span className="employee-history__position">{entry.position}</span>
                                <strong className="employee-history__salary">{formatMoney(entry.salary)}</strong>
                                <time className="employee-history__date" dateTime={entry.recordedAt}>
                                    {formatDate(entry.recordedAt, { showTime: true })}
                                </time>
                                <div className="employee-history__track" aria-hidden="true">
                                    <div
                                        className="employee-history__bar"
                                        style={{ width: `${entry.salary / maxSalary * 100}%` }}
                                    />
                                </div>
                            </li>
                        ))}
                    </ol>
                    <Pagination
                        page={page}
                        pageCount={pageCount}
                        visibleCount={entries.length}
                        totalCount={totalCount}
                        ariaLabel="Страницы истории изменений"
                        onPageChange={setPage}
                    />
                </section>
            </div>
        </Modal>
    );
};

export default EmployeeHistoryModal;
