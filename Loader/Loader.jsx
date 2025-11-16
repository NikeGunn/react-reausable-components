/**
 * 🎯 LOADER/SPINNER COMPONENT
 *
 * Loading indicator for async operations.
 * Perfect for: API calls, page loads, button states
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {string} type - Loader type: 'spinner', 'dots', 'pulse', 'bar' (default: 'spinner')
 * @param {string} size - Size: 'small', 'medium', 'large' (default: 'medium')
 * @param {string} color - CSS color value (default: '#3b82f6')
 * @param {string} text - Optional loading text below loader
 * @param {boolean} fullscreen - Cover entire screen (default: false)
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Spinner
 * -------------------------
 * {isLoading && <Loader />}
 *
 * Example 2: With Text
 * --------------------
 * <Loader text="Loading data..." type="spinner" />
 *
 * Example 3: Different Types
 * ---------------------------
 * <Loader type="dots" size="small" />
 * <Loader type="pulse" color="#ef4444" />
 * <Loader type="bar" size="large" />
 *
 * Example 4: Fullscreen Loader
 * -----------------------------
 * {isLoading && (
 *   <Loader
 *     fullscreen={true}
 *     text="Processing your request..."
 *     size="large"
 *   />
 * )}
 *
 * Example 5: In Button
 * --------------------
 * <button disabled={loading}>
 *   {loading ? <Loader type="spinner" size="small" /> : 'Submit'}
 * </button>
 */

import './Loader.css';

function Loader({
  type = 'spinner',
  size = 'medium',
  color = '#3b82f6',
  text,
  fullscreen = false
}) {
  const loaderContent = (
    <div className={`loader-content ${size}`}>
      {type === 'spinner' && (
        <div className="loader-spinner" style={{ borderTopColor: color }}></div>
      )}

      {type === 'dots' && (
        <div className="loader-dots">
          <div style={{ backgroundColor: color }}></div>
          <div style={{ backgroundColor: color }}></div>
          <div style={{ backgroundColor: color }}></div>
        </div>
      )}

      {type === 'pulse' && (
        <div className="loader-pulse" style={{ backgroundColor: color }}></div>
      )}

      {type === 'bar' && (
        <div className="loader-bar">
          <div className="loader-bar-fill" style={{ backgroundColor: color }}></div>
        </div>
      )}

      {text && <p className="loader-text">{text}</p>}
    </div>
  );

  if (fullscreen) {
    return (
      <div className="loader-fullscreen">
        {loaderContent}
      </div>
    );
  }

  return loaderContent;
}

export default Loader;
