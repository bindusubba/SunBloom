'use client';
import { useState } from 'react';
import { useToast } from '@/context/ToastContext';
import styles from './EsewaModal.module.css';

export default function EsewaModal({ total, onPaymentSuccess, onClose }) {
  const [esewaId, setEsewaId] = useState('');
  const [mpin, setMpin] = useState('');
  const [status, setStatus] = useState('form'); // 'form' | 'processing' | 'success'
  const [statusMessage, setStatusMessage] = useState('');
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!esewaId || !mpin) {
      showToast('Please enter your eSewa ID and MPIN/Password', 'error');
      return;
    }

    // eSewa credentials validation check (mock)
    if (esewaId.length < 10) {
      showToast('Please enter a valid eSewa ID (Mobile Number or Email)', 'error');
      return;
    }

    setStatus('processing');
    setStatusMessage('Connecting to eSewa Secure Server...');

    setTimeout(() => {
      setStatusMessage('Verifying credentials & balance...');
      
      setTimeout(() => {
        setStatusMessage('Authorizing Transaction...');
        
        setTimeout(() => {
          setStatus('success');
          onPaymentSuccess();
          showToast('Payment successful via eSewa!', 'success');
        }, 1200);
      }, 1200);
    }, 1000);
  };

  return (
    <div className={styles.overlay} onClick={onClose} id="esewa-modal">
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {status !== 'success' && (
          <div className={styles.header}>
            <span className={styles.logo}>eSewa</span>
            <span className={styles.subtitle}>Secure Payment Gateway</span>
            <button className={styles.closeBtn} onClick={onClose} aria-label="Close eSewa Modal">
              ✕
            </button>
          </div>
        )}

        {status === 'form' && (
          <div className={styles.body}>
            <div className={styles.summary}>
              <span className={styles.summaryLabel}>Total Payable Amount:</span>
              <span className={styles.summaryTotal}>Rs. {total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="esewa-id">eSewa ID (Mobile / Email)</label>
                <input
                  type="text"
                  id="esewa-id"
                  className={styles.input}
                  placeholder="98XXXXXXXX or email@domain.com"
                  value={esewaId}
                  onChange={(e) => setEsewaId(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="esewa-mpin">MPIN / Password</label>
                <input
                  type="password"
                  id="esewa-mpin"
                  className={styles.input}
                  placeholder="4-digit MPIN or password"
                  value={mpin}
                  onChange={(e) => setMpin(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className={styles.payBtn} id="esewa-pay-btn">
                <span>🟢</span> Pay Rs. {total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </button>
            </form>
          </div>
        )}

        {status === 'processing' && (
          <div className={styles.body} style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div className="spinner" style={{ border: '4px solid rgba(96, 187, 70, 0.1)', borderLeftColor: '#60bb46', width: '50px', height: '50px', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 24px auto' }} />
            <h3 style={{ marginBottom: '8px', color: 'var(--color-text)' }}>Processing Payment</h3>
            <p style={{ color: 'var(--color-text-light)', fontSize: '14px' }}>{statusMessage}</p>
          </div>
        )}

        {status === 'success' && (
          <div className={styles.successView}>
            <div className={styles.successIcon}>✓</div>
            <h3 className={styles.successTitle}>Payment Successful!</h3>
            <p className={styles.successText}>
              Your transaction has been authorized successfully. Thank you for shopping with SunBloom!
            </p>
            <button className={styles.doneBtn} onClick={onClose} id="esewa-done-btn">
              Back to Store
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
