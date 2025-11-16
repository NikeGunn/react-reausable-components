/**
 * 🎯 SPINNER/LOADING COMPONENT
 *
 * Versatile loading indicator with multiple styles and sizes.
 * Perfect for: async operations, page loading, button states
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {string} variant - Spinner type: 'circular', 'dots', 'bars', 'pulse', 'ring' (default: 'circular')
 * @param {string} size - Size: 'small', 'medium', 'large' (default: 'medium')
 * @param {string} color - Color: 'primary', 'secondary', 'white', 'success', 'danger' (default: 'primary')
 * @param {string} text - Loading text to display
 * @param {boolean} fullScreen - Cover full screen with overlay (default: false)
 * @param {string} position - Text position: 'bottom', 'right' (default: 'bottom')
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Spinner
 * ------------------------
 * <Spinner />
 *
 * Example 2: With Loading Text
 * ----------------------------
 * <Spinner text="Loading..." />
 *
 * Example 3: Full Screen Loader
 * -----------------------------
 * {loading && <Spinner fullScreen text="Loading data..." />}
 *
 * Example 4: Different Variants
 * -----------------------------
 * <Spinner variant="circular" />
 * <Spinner variant="dots" />
 * <Spinner variant="bars" />
 * <Spinner variant="pulse" />
 * <Spinner variant="ring" />
 *
 * Example 5: Different Sizes
 * --------------------------
 * <Spinner size="small" />
 * <Spinner size="medium" />
 * <Spinner size="large" />
 *
 * Example 6: Different Colors
 * ---------------------------
 * <Spinner color="primary" />
 * <Spinner color="success" />
 * <Spinner color="danger" />
 * <Spinner color="white" /> {/* For dark backgrounds */}
 *
 * Example 7: Button Loading State
  * --------------------------------
 * <button disabled={loading}>
      *   {loading ? (
 * <>
          *       <Spinner size="small" color="white" />
          *       <span style={{ marginLeft: '8px' }}>Processing...</span>
          *     </>
        *   ) : (
 * 'Submit'
        *   )}
      * </button>
    *
 * Example 8: Inline Loader
  * ------------------------
 * <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      *   <Spinner size="small" />
      *   <span>Fetching data...</span>
      * </div>
    *
 * Example 9: Card Loading State
  * -----------------------------
 * {
      loading?(
 *   <div style = {{ textAlign: 'center', padding: '40px'}} >
 * <Spinner text="Loading content..." />
    *   </div >
 * ) : (
 * <CardContent />
  * )}
 */

import './Spinner.css';

function Spinner({
  variant = 'circular',
  size = 'medium',
  color = 'primary',
  text,
  fullScreen = false,
  position = 'bottom'
}) {
  const spinnerContent = (
    <div className={`spinner-wrapper spinner-position-${position}`}>
      <div className={`spinner spinner-${variant} spinner-${size} spinner-color-${color}`}>
        {variant === 'dots' && (
          <>
            <div className="spinner-dot"></div>
            <div className="spinner-dot"></div>
            <div className="spinner-dot"></div>
          </>
        )}
        {variant === 'bars' && (
          <>
            <div className="spinner-bar"></div>
            <div className="spinner-bar"></div>
            <div className="spinner-bar"></div>
            <div className="spinner-bar"></div>
          </>
        )}
        {variant === 'pulse' && (
          <div className="spinner-pulse-circle"></div>
        )}
      </div>
      {text && <div className="spinner-text">{text}</div>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="spinner-fullscreen">
        {spinnerContent}
      </div>
    );
  }

  return spinnerContent;
}

export default Spinner;
