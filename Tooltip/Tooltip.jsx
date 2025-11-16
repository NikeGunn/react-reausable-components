/**
 * 🎯 TOOLTIP COMPONENT
 *
 * Shows informational text when hovering over an element.
 * Perfect for: help text, icons explanation, additional info
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {string} content - Text to show in tooltip
 * @param {string} position - Where tooltip appears: 'top', 'bottom', 'left', 'right' (default: 'top')
 * @param {number} delay - Delay before showing (ms, default: 200)
 * @param {ReactNode} children - Element to attach tooltip to
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Tooltip
 * -------------------------
 * <Tooltip content="Click to edit">
 *   <button>Edit</button>
 * </Tooltip>
 *
 * Example 2: Different Positions
 * -------------------------------
 * <Tooltip content="Save your changes" position="right">
 *   <button>💾 Save</button>
 * </Tooltip>
 *
 * <Tooltip content="Delete item" position="bottom">
 *   <button>🗑️</button>
 * </Tooltip>
 *
 * Example 3: With Custom Delay
 * -----------------------------
 * <Tooltip content="This appears after 1 second" delay={1000}>
 *   <span>Hover me slowly</span>
 * </Tooltip>
 *
 * Example 4: Icon with Tooltip
 * -----------------------------
 * <Tooltip content="This feature helps you manage your profile">
 *   <span style={{ cursor: 'help' }}>ℹ️</span>
 * </Tooltip>
 */

import { useState, useRef } from 'react';
import './Tooltip.css';

function Tooltip({
  content,
  position = 'top',
  delay = 200,
  children
}) {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const handleMouseLeave = () => {
    clearTimeout(timeoutRef.current);
    setIsVisible(false);
  };

  return (
    <div
      className="tooltip-wrapper"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      {isVisible && (
        <div className={`tooltip-content tooltip-${position}`}>
          {content}
          <div className="tooltip-arrow"></div>
        </div>
      )}
    </div>
  );
}

export default Tooltip;
