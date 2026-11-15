export type ToastType = 'success' | 'error';

export interface ToastMessage {
    id: string;
    title: string;
    message: string;
    type: ToastType;
}