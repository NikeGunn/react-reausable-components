/**
 * 🎯 TOAST/NOTIFICATION COMPONENT
 *
 * Temporary messages for success, errors, warnings, info.
 * Perfect for: form submissions, API responses, user feedback
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {Array} toasts - Array of toast objects from useToast hook
 * @param {string} position - Position: 'top-right', 'top-left', 'bottom-right', 'bottom-left' (default: 'top-right')
 *
 * ============================================
 * USAGE WITH CUSTOM HOOK:
 * ============================================
 *
 * Step 1: Create useToast.js hook (included below)
 * Step 2: Use in your component
 *
 * Example 1: Basic Usage
 * ----------------------
 * import Toast from './Toast/Toast';
 * import { useToast } from './hooks/useToast';
 *
 * function App() {
 *   const { toasts, addToast, removeToast } = useToast();
 *
 *   const handleSuccess = () => {
 *     addToast('Success!', 'Data saved successfully', 'success');
 *   };
 *
 *   const handleError = () => {
 *     addToast('Error!', 'Something went wrong', 'error');
 *   };
 *
 *   return (
 *     <>
 *       <Toast toasts={toasts} removeToast={removeToast} />
 *       <button onClick={handleSuccess}>Show Success</button>
 *       <button onClick={handleError}>Show Error</button>
 *     </>
 *   );
 * }
 *
 * Example 2: Different Types
 * ---------------------------
 * addToast('Success', 'Operation completed', 'success');
 * addToast('Warning', 'Please check your input', 'warning');
 * addToast('Error', 'Failed to load data', 'error');
 * addToast('Info', 'New update available', 'info');
 *
 * Example 3: Custom Duration
 * ---------------------------
 * addToast('Message', 'This stays for 10 seconds', 'info', 10000);
 *
 * Example 4: Different Position
 * ------------------------------
 * <Toast toasts={toasts} removeToast={removeToast} position="bottom-right" />
 */

import { useEffect } from 'react';
import './Toast.css';

function Toast({ toasts, removeToast, position = 'top-right' }) {
  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  };

  return (
    <div className={`toast-container toast-${position}`}>
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          icon={icons[toast.type]}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
}

function ToastItem({ toast, icon, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, toast.duration || 5000);

    return () => clearTimeout(timer);
  }, [toast.duration, onClose]);

  return (
    <div className={`toast toast-${toast.type}`}>
      <div className="toast-icon">{icon}</div>
      <div className="toast-content">
        <div className="toast-title">{toast.title}</div>
        {toast.message && <div className="toast-message">{toast.message}</div>}
      </div>
      <button className="toast-close" onClick={onClose}>
        ×
      </button>
    </div>
  );
}

export default Toast;

/**
 * ============================================
 * CUSTOM HOOK: useToast.js
 * Save this in src/hooks/useToast.js
 * ============================================
 */

/*
import { useState, useCallback } from 'react';

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((title, message, type = 'info', duration = 5000) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, title, message, type, duration }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  return { toasts, addToast, removeToast };
}
*/
