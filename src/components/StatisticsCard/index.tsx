import type { StatisticsCardConfig } from '@/components/Statistics/statisticsCards';

import './StatisticsCard.scss';

interface StatisticsCardProps extends Omit<StatisticsCardConfig, 'key'> {
    value: number;
}

const StatisticsCard = ({ title, value, IconComponent, iconClassName, formatter }: StatisticsCardProps) => {

    return (
        <div className="stat-card">
            <div className="stat-card__header">
                <span>{title}</span>
                <IconComponent className={iconClassName} />
            </div>

            <strong>{formatter ? formatter(value) : value}</strong>
        </div>
    );
};
 
export default StatisticsCard;
