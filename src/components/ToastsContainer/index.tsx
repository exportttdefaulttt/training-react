import type { ToastMessage } from '@/shared/toast';
import Toast from '@/components/Toast';

import './ToastsContainer.scss';

interface ToastsContainerProps {
    toasts: ToastMessage[];
    onClose: (id: string) => void;
}

const ToastsContainer = ({ toasts, onClose }: ToastsContainerProps) => {

    return (
        <div className="toast-container">
            {toasts.map(toast => (
                <Toast
                    key={toast.id}
                    toast={toast}
                    onClose={onClose}
                />
            ))}
        </div>
    );
}
 
export default ToastsContainer;