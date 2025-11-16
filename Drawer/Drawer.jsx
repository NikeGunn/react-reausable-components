/**
 * 🎯 DRAWER/SIDEBAR COMPONENT
 *
 * Slide-in panel for navigation, forms, or additional content.
 * Perfect for: mobile menus, filters, settings panels, shopping carts
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {boolean} isOpen - Controls drawer visibility
 * @param {function} onClose - Called when drawer should close
 * @param {string} position - Position: 'left', 'right', 'top', 'bottom' (default: 'right')
 * @param {string} size - Drawer size: 'small', 'medium', 'large', 'full' (default: 'medium')
 * @param {string} title - Drawer title in header
 * @param {ReactNode} children - Drawer content
 * @param {ReactNode} footer - Optional footer content
 * @param {boolean} closeOnOverlayClick - Close when clicking outside (default: true)
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Drawer
 * -----------------------
 * const [open, setOpen] = useState(false);
 *
 * <Drawer
 *   isOpen={open}
 *   onClose={() => setOpen(false)}
 *   title="Menu"
 * >
 *   <nav>
 *     <a href="/">Home</a>
 *     <a href="/about">About</a>
 *     <a href="/contact">Contact</a>
 *   </nav>
 * </Drawer>
 *
 * Example 2: Shopping Cart
 * ------------------------
 * <Drawer
 *   isOpen={cartOpen}
 *   onClose={() => setCartOpen(false)}
 *   title="Shopping Cart"
 *   footer={
 *     <Button fullWidth onClick={handleCheckout}>
 *       Checkout - ${total}
 *     </Button>
 *   }
 * >
 *   {cartItems.map(item => (
 *     <CartItem key={item.id} item={item} />
 *   ))}
 * </Drawer>
 *
 * Example 3: Filter Panel (Left Side)
 * ------------------------------------
 * <Drawer
 *   isOpen={filtersOpen}
 *   onClose={() => setFiltersOpen(false)}
 *   title="Filters"
 *   position="left"
 *   size="small"
 * >
 *   <FilterForm onApply={handleApplyFilters} />
 * </Drawer>
 *
 * Example 4: Notification Panel (Right Side)
 * ------------------------------------------
 * <Drawer
 *   isOpen={notificationsOpen}
 *   onClose={() => setNotificationsOpen(false)}
 *   title="Notifications"
 *   position="right"
 * >
 *   {notifications.map(notif => (
 *     <NotificationItem key={notif.id} notification={notif} />
 *   ))}
 * </Drawer>
 *
 * Example 5: Mobile Navigation
 * ----------------------------
 * <Drawer
 *   isOpen={mobileMenuOpen}
 *   onClose={() => setMobileMenuOpen(false)}
 *   position="left"
 *   size="full"
 *   title="Menu"
 * >
 *   <MobileNav />
 * </Drawer>
 *
 * Example 6: User Settings
 * ------------------------
 * <Drawer
 *   isOpen={settingsOpen}
 *   onClose={() => setSettingsOpen(false)}
 *   title="Settings"
 *   footer={
 *     <>
 *       <Button onClick={handleSave}>Save Changes</Button>
 *       <Button variant="ghost" onClick={() => setSettingsOpen(false)}>
 *         Cancel
 *       </Button>
 *     </>
 *   }
 * >
 *   <SettingsForm />
 * </Drawer>
 *
 * Example 7: Top Drawer (Announcement)
 * -------------------------------------
 * <Drawer
 *   isOpen={announcementOpen}
 *   onClose={() => setAnnouncementOpen(false)}
 *   position="top"
 *   size="small"
 * >
 *   <Announcement />
 * </Drawer>
 */

import { useEffect } from 'react';
import './Drawer.css';

function Drawer({
  isOpen,
  onClose,
  position = 'right',
  size = 'medium',
  title,
  children,
  footer,
  closeOnOverlayClick = true
}) {
  // Close on ESC key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Prevent body scroll when drawer is open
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
    <div className="drawer-overlay" onClick={handleOverlayClick}>
      <div className={`drawer drawer-${position} drawer-${size}`}>
        {/* Header */}
        <div className="drawer-header">
          {title && <h2 className="drawer-title">{title}</h2>}
          <button
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Close drawer"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="drawer-body">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="drawer-footer">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export default Drawer;
