import { useMemo, useState, type ReactNode } from 'react';
import { nanoid } from '@reduxjs/toolkit';
import { ToastContext, type ToastContextValue } from './ToastContext';
import ToastsContainer from '@/components/ToastsContainer';
import type { ToastMessage, ToastType } from "@/shared/toast";

interface ToastProviderProps {
    children: ReactNode;
}

const ToastProvider = ({ children }: ToastProviderProps) => {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);

    const value: ToastContextValue = useMemo(() => ({
        showToast: (title: string, message: string, type: ToastType) => {
            const id = nanoid();
            setToasts(toasts => [...toasts, { id, title, message, type }]);
        },
        removeToast: (id: string) => {
            setToasts(toasts => toasts.filter(toast => toast.id !== id));
        },
    }), []);

    return (
        <ToastContext.Provider value={value}>
            {children}
            <ToastsContainer toasts={toasts} onClose={value.removeToast} />
        </ToastContext.Provider>
    );
};

export default ToastProvider;