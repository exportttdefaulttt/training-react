import { createContext } from 'react';

import type { ToastType } from '@/shared/toast';

export interface ToastContextValue {
    showToast: (title: string, message: string, type: ToastType) => void;
    removeToast: (id: string) => void;
}

export const ToastContext = createContext<ToastContextValue | null>(null);