import { Users, UserStar, Wallet, TrendingUp, type LucideIcon } from 'lucide-react';
import type { Statistics } from '@/shared/statistics';
import { formatMoney } from '@/utils/formatters';

export type StatisticsCardConfig = {
    key: keyof Statistics;
    title: string;
    IconComponent: LucideIcon;
    iconClassName: string;
    formatter?: (value: number) => string;
};

export const STATISTICS_CARDS: StatisticsCardConfig[] = [
    {
        key: 'totalEmployees',
        title: 'Сотрудников',
        IconComponent: Users,
        iconClassName: 'employees-icon',
    },
    {
        key: 'totalImportantEmployees',
        title: 'Важные',
        IconComponent: UserStar,
        iconClassName: 'important-icon',
    },
    {
        key: 'payrollFund',
        title: 'Фонд оплаты',
        IconComponent: Wallet,
        iconClassName: 'salary-icon',
        formatter: formatMoney,
    },
    {
        key: 'averageSalary',
        title: 'Средняя З/П',
        IconComponent: TrendingUp,
        iconClassName: 'average-icon',
        formatter: formatMoney,
    },
];
