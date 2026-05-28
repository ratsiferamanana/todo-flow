import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ToastProps {
  id: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  onClose: (id: string) => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  id,
  message,
  actionLabel,
  onAction,
  onClose,
  duration = 5000,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, duration);

    return () => clearTimeout(timer);
  }, [id, duration, onClose]);

  return (
    <div className="toast">
      <span style={{ fontWeight: 500 }}>{message}</span>
      {actionLabel && onAction && (
        <button
          onClick={() => {
            onAction();
            onClose(id);
          }}
          style={{
            color: 'var(--primary)',
            fontSize: '0.85rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            padding: '0.25rem 0.5rem',
            background: 'var(--primary-glow)',
            marginLeft: 'auto',
          }}
        >
          {actionLabel}
        </button>
      )}
      <button
        onClick={() => onClose(id)}
        style={{
          color: 'var(--text-muted)',
          padding: '2px',
        }}
        aria-label="Fermer"
      >
        <X size={16} />
      </button>
    </div>
  );
};

interface ToastContainerProps {
  toasts: Array<{
    id: string;
    message: string;
    actionLabel?: string;
    onAction?: () => void;
  }>;
  onClose: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onClose }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          id={toast.id}
          message={toast.message}
          actionLabel={toast.actionLabel}
          onAction={toast.onAction}
          onClose={onClose}
        />
      ))}
    </div>
  );
};
