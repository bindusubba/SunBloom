'use client';
import { useToast } from '@/context/ToastContext';
import styles from './Toast.module.css';

export default function Toast() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className={styles.container}>
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`${styles.toast} ${
            toast.type === 'error' ? styles.error : toast.type === 'info' ? styles.info : styles.success
          }`}
          role="alert"
        >
          <span>
            {toast.type === 'error' ? '❌' : toast.type === 'info' ? 'ℹ️' : '✅'}
          </span>
          <div>{toast.message}</div>
          <button className={styles.closeBtn} onClick={() => removeToast(toast.id)}>
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
