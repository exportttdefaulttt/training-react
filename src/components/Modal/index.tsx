import { useId, useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { X } from 'lucide-react';

import Portal from '@/components/Portal';

import './Modal.scss';

interface ModalProps {
    title: string;
    onClose: () => void;
    children: ReactNode;
}

const focusableElements = 'button:not(:disabled), input:not(:disabled):not([type="hidden"]), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex^="-"])';

const Modal = ({ title, children, onClose }: ModalProps) => {
    const titleId = useId();
    const closeButton = useRef<HTMLButtonElement>(null);

    useLayoutEffect(() => {
        const previousFocus = document.activeElement;
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';
        closeButton.current?.focus();

        return () => {
            document.body.style.overflow = previousOverflow;
            if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
                previousFocus.focus();
            }
        };
    }, []);

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key === 'Escape') {
            event.preventDefault();
            onClose();
            return;
        }

        if (event.key !== 'Tab') return;

        const elements = event.currentTarget.querySelectorAll<HTMLElement>(focusableElements);
        const first = elements[0];
        const last = elements[elements.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && active === first) {
            event.preventDefault();
            last?.focus();
        } else if (!event.shiftKey && active === last) {
            event.preventDefault();
            first?.focus();
        }
    };

    return (
        <Portal>
            <div
                className="modal"
                onClick={event => {
                    if (event.target === event.currentTarget) onClose();
                }}
            >
                <div
                    className="modal__content"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby={titleId}
                    onKeyDown={handleKeyDown}
                >
                    <div className="modal__header">
                        <h2 className="modal__title" id={titleId}>{title}</h2>
                        <button
                            ref={closeButton}
                            onClick={onClose}
                            type="button"
                            className="modal__close-btn"
                            aria-label="Закрыть окно"
                        >
                            <X size={18} strokeWidth={3} aria-hidden="true" />
                        </button>
                    </div>

                    {children}
                </div>
            </div>
        </Portal>
    );
};

export default Modal;
