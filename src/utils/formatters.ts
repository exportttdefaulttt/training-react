type FormatDateOptions = {
    showTime?: boolean;
};

export const formatDate = (date: string, { showTime = false }: FormatDateOptions = {}): string => {
    return new Intl.DateTimeFormat('ru-RU', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        ...(showTime && { hour: '2-digit', minute: '2-digit', })
    }).format(new Date(date));
};

export const formatMoney = (value: number): string => {
    return value > 0
        ? `${value.toLocaleString('ru-RU')} ₽`
        : '—';
};
