import { useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

import './Modal.scss';

interface ModalProps {
    title: string;
    onClose: () => void;
    children: React.ReactNode;
}

const Modal = ({ title, children, onClose }: ModalProps) => {

    useLayoutEffect(() => {
        document.body.style.overflow = 'hidden';

        return () => { 
            document.body.style.overflow = ''; 
        }
    }, []);

    return createPortal(
        <div className="modal" onClick={onClose}>
            <div className="modal__content" onClick={(e) => e.stopPropagation()}>
                <div className="modal__header">
                    <h2 className="modal__title">{title}</h2>
                    <button
                        onClick={onClose}
                        type="button"
                        className="modal__close-btn"
                    >
                        <X size={18}  strokeWidth={3}/>
                    </button>
                </div>

                {children}
            </div>
        </div>,
        document.body
    );
};

export default Modal;