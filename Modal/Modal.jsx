/**
 * 🎯 MODAL COMPONENT
 *
 * A flexible popup dialog that overlays the page.
 * Perfect for: forms, confirmations, image viewers, alerts
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {boolean} isOpen - Controls visibility of modal
 * @param {function} onClose - Function called when modal should close
 * @param {string} title - Optional header title
 * @param {string} size - Modal size: 'small', 'medium', 'large' (default: 'medium')
 * @param {boolean} closeOnOverlayClick - Close when clicking outside (default: true)
 * @param {ReactNode} children - Content inside modal
 * @param {ReactNode} footer - Optional footer content (buttons, etc.)
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Modal
 * ----------------------
 * const [isOpen, setIsOpen] = useState(false);
 *
 * <Modal
 *   isOpen={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   title="Welcome!"
 * >
 *   <p>This is a basic modal.</p>
 * </Modal>
 *
 * Example 2: Confirmation Dialog
 * -------------------------------
 * <Modal
 *   isOpen={showConfirm}
 *   onClose={() => setShowConfirm(false)}
 *   title="Delete Item?"
 *   size="small"
 *   footer={
 *     <>
 *       <button onClick={handleDelete}>Delete</button>
 *       <button onClick={() => setShowConfirm(false)}>Cancel</button>
 *     </>
 *   }
 * >
 *   <p>Are you sure you want to delete this item?</p>
 * </Modal>
 *
 * Example 3: Form Modal
 * ----------------------
 * <Modal
 *   isOpen={showForm}
 *   onClose={() => setShowForm(false)}
 *   title="Add User"
 *   size="large"
 *   closeOnOverlayClick={false}
 * >
 *   <form onSubmit={handleSubmit}>
 *     <input type="text" placeholder="Name" />
 *     <input type="email" placeholder="Email" />
 *     <button type="submit">Submit</button>
 *   </form>
 * </Modal>
 */

import { useEffect } from 'react';
import './Modal.css';

function Modal({
  isOpen,
  onClose,
  title,
  size = 'medium',
  closeOnOverlayClick = true,
  children,
  footer
}) {
  // Close modal on ESC key press
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className={`modal-content modal-${size}`}>
        {/* Header */}
        <div className="modal-header">
          {title && <h2 className="modal-title">{title}</h2>}
          <button
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {children}
        </div>

        {/* Footer (optional) */}
        {footer && (
          <div className="modal-footer">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export default Modal;
