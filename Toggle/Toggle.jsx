/**
 * 🎯 TOGGLE/SWITCH COMPONENT
 *
 * Boolean state switcher with smooth animation.
 * Perfect for: settings, feature flags, on/off states
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {boolean} checked - Toggle state
 * @param {function} onChange - Called with new boolean value
 * @param {string} label - Label text next to toggle
 * @param {string} size - Size: 'small', 'medium', 'large' (default: 'medium')
 * @param {boolean} disabled - Disable toggle
 * @param {string} labelPosition - Label position: 'left', 'right' (default: 'right')
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Toggle
 * ------------------------
 * const [isEnabled, setIsEnabled] = useState(false);
 *
 * <Toggle
 *   checked={isEnabled}
 *   onChange={setIsEnabled}
 *   label="Enable notifications"
 * />
 *
 * Example 2: Settings Panel
 * --------------------------
 * const [settings, setSettings] = useState({
 *   darkMode: false,
 *   notifications: true,
 *   autoSave: true
 * });
 *
 * <Toggle
 *   checked={settings.darkMode}
 *   onChange={(value) => setSettings({...settings, darkMode: value})}
 *   label="Dark Mode"
 * />
 *
 * <Toggle
 *   checked={settings.notifications}
 *   onChange={(value) => setSettings({...settings, notifications: value})}
 *   label="Email Notifications"
 * />
 *
 * Example 3: Different Sizes
 * ---------------------------
 * <Toggle checked={val1} onChange={setVal1} size="small" label="Small" />
 * <Toggle checked={val2} onChange={setVal2} size="medium" label="Medium" />
 * <Toggle checked={val3} onChange={setVal3} size="large" label="Large" />
 *
 * Example 4: Label on Left
 * -------------------------
 * <Toggle
 *   checked={isPublic}
 *   onChange={setIsPublic}
 *   label="Make profile public"
 *   labelPosition="left"
 * />
 *
 * Example 5: Disabled State
 * --------------------------
 * <Toggle
 *   checked={true}
 *   onChange={() => {}}
 *   label="Premium feature (disabled)"
 *   disabled={true}
 * />
 */

import './Toggle.css';

function Toggle({
  checked,
  onChange,
  label,
  size = 'medium',
  disabled = false,
  labelPosition = 'right'
}) {
  const handleChange = () => {
    if (!disabled) {
      onChange(!checked);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleChange();
    }
  };

  const toggleElement = (
    <div
      className={`toggle-switch toggle-${size} ${checked ? 'checked' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={handleChange}
      onKeyPress={handleKeyPress}
      role="switch"
      aria-checked={checked}
      tabIndex={disabled ? -1 : 0}
    >
      <div className="toggle-track">
        <div className="toggle-thumb"></div>
      </div>
    </div>
  );

  if (!label) {
    return toggleElement;
  }

  return (
    <label className={`toggle-container toggle-label-${labelPosition} ${disabled ? 'disabled' : ''}`}>
      {labelPosition === 'left' && <span className="toggle-label">{label}</span>}
      {toggleElement}
      {labelPosition === 'right' && <span className="toggle-label">{label}</span>}
    </label>
  );
}

export default Toggle;
