/**
 * 🎯 BUTTON COMPONENT
 *
 * Versatile button with multiple variants, sizes, and states.
 * Perfect for: actions, forms, navigation, CTAs
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {string} variant - Button style: 'primary', 'secondary', 'success', 'danger', 'ghost', 'link' (default: 'primary')
 * @param {string} size - Button size: 'small', 'medium', 'large' (default: 'medium')
 * @param {boolean} disabled - Disable button (default: false)
 * @param {boolean} loading - Show loading spinner (default: false)
 * @param {boolean} fullWidth - Take full width of container (default: false)
 * @param {string} icon - Icon to display before text
 * @param {string} iconRight - Icon to display after text
 * @param {function} onClick - Click handler
 * @param {string} type - Button type: 'button', 'submit', 'reset' (default: 'button')
 * @param {ReactNode} children - Button content
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Buttons
 * -------------------------
 * <Button variant="primary" onClick={handleSubmit}>Submit</Button>
 * <Button variant="secondary">Cancel</Button>
 * <Button variant="danger">Delete</Button>
 * <Button variant="success">Approve</Button>
 *
 * Example 2: With Icons
 * ----------------------
 * <Button icon="➕" onClick={handleAdd}>Add Item</Button>
 * <Button icon="💾" variant="success">Save</Button>
 * <Button iconRight="→">Next</Button>
 *
 * Example 3: Loading State
 * -------------------------
 * const [loading, setLoading] = useState(false);
 *
 * const handleSubmit = async () => {
 *   setLoading(true);
 *   await saveData();
 *   setLoading(false);
 * };
 *
 * <Button loading={loading} onClick={handleSubmit}>
 *   Save Data
 * </Button>
 *
 * Example 4: Different Sizes
 * ---------------------------
 * <Button size="small">Small</Button>
 * <Button size="medium">Medium</Button>
 * <Button size="large">Large</Button>
 *
 * Example 5: Full Width
 * ----------------------
 * <Button fullWidth variant="primary">
 *   Sign In
 * </Button>
 *
 * Example 6: Ghost and Link Variants
 * -----------------------------------
 * <Button variant="ghost">Ghost Button</Button>
 * <Button variant="link">Link Button</Button>
 *
 * Example 7: Disabled State
 * --------------------------
 * <Button disabled>Disabled Button</Button>
 */

import './Button.css';

function Button({
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  iconRight,
  onClick,
  type = 'button',
  children,
  ...rest
}) {
  const handleClick = (e) => {
    if (!disabled && !loading && onClick) {
      onClick(e);
    }
  };

  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size} ${fullWidth ? 'btn-full-width' : ''} ${loading ? 'btn-loading' : ''}`}
      disabled={disabled || loading}
      onClick={handleClick}
      {...rest}
    >
      {loading && (
        <span className="btn-spinner">
          <span className="spinner"></span>
        </span>
      )}

      {!loading && icon && <span className="btn-icon-left">{icon}</span>}

      {!loading && <span className="btn-content">{children}</span>}

      {!loading && iconRight && <span className="btn-icon-right">{iconRight}</span>}

      {loading && <span className="btn-loading-text">Loading...</span>}
    </button>
  );
}

export default Button;
