/**
 * 🎯 ALERT COMPONENT
 *
 * Feedback messages for important information, warnings, or errors.
 * Perfect for: notifications, form validation, system messages
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {string} type - Alert type: 'info', 'success', 'warning', 'error' (default: 'info')
 * @param {string} title - Alert title (optional)
 * @param {ReactNode} children - Alert message content
 * @param {boolean} dismissible - Show close button (default: false)
 * @param {function} onClose - Called when alert is closed
 * @param {string} icon - Custom icon (default: auto based on type)
 * @param {string} variant - Style variant: 'filled', 'outlined', 'soft' (default: 'soft')
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Alerts
 * -----------------------
 * <Alert type="info">This is an informational message.</Alert>
 * <Alert type="success">Your changes have been saved!</Alert>
 * <Alert type="warning">Please review your input.</Alert>
 * <Alert type="error">An error occurred. Please try again.</Alert>
 *
 * Example 2: Alert with Title
 * ---------------------------
 * <Alert type="success" title="Success!">
 *   Your profile has been updated successfully.
 * </Alert>
 *
 * Example 3: Dismissible Alert
 * ----------------------------
 * const [showAlert, setShowAlert] = useState(true);
 *
 * {showAlert && (
 *   <Alert
 *     type="warning"
 *     dismissible
 *     onClose={() => setShowAlert(false)}
 *   >
 *     Please complete your profile to continue.
 *   </Alert>
 * )}
 *
 * Example 4: Different Variants
 * -----------------------------
 * <Alert type="info" variant="filled">Filled variant</Alert>
 * <Alert type="success" variant="outlined">Outlined variant</Alert>
 * <Alert type="warning" variant="soft">Soft variant (default)</Alert>
 *
 * Example 5: Custom Icon
 * ----------------------
 * <Alert type="info" icon="🎉">
 *   Welcome to our platform!
 * </Alert>
 *
 * Example 6: Form Validation Alert
 * ---------------------------------
 * {errors.length > 0 && (
 *   <Alert type="error" title="Validation Errors" dismissible>
 *     <ul>
 *       {errors.map((error, i) => (
 *         <li key={i}>{error}</li>
 *       ))}
 *     </ul>
 *   </Alert>
 * )}
 *
 * Example 7: Auto-dismiss Alert
 * -----------------------------
 * const [show, setShow] = useState(true);
 *
 * useEffect(() => {
 *   if (show) {
 *     const timer = setTimeout(() => setShow(false), 5000);
 *     return () => clearTimeout(timer);
 *   }
 * }, [show]);
 *
 * {show && (
 *   <Alert type="success" dismissible onClose={() => setShow(false)}>
 *     This alert will auto-dismiss in 5 seconds.
 *   </Alert>
 * )}
 */

import { useState } from 'react';
import './Alert.css';

function Alert({
  type = 'info',
  title,
  children,
  dismissible = false,
  onClose,
  icon,
  variant = 'soft'
}) {
  const [isVisible, setIsVisible] = useState(true);

  const defaultIcons = {
    info: 'ℹ️',
    success: '✓',
    warning: '⚠️',
    error: '✕'
  };

  const displayIcon = icon || defaultIcons[type];

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) {
      setTimeout(onClose, 300); // Wait for animation
    }
  };

  if (!isVisible) return null;

  return (
    <div className={`alert alert-${type} alert-${variant}`} role="alert">
      <div className="alert-icon">
        {displayIcon}
      </div>

      <div className="alert-content">
        {title && <div className="alert-title">{title}</div>}
        <div className="alert-message">{children}</div>
      </div>

      {dismissible && (
        <button
          className="alert-close"
          onClick={handleClose}
          aria-label="Close alert"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default Alert;
