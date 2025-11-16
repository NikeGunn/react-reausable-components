/**
 * 🎯 INPUT COMPONENT
 *
 * Enhanced form input with validation, icons, and error states.
 * Perfect for: forms, search bars, data entry
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {string} type - Input type: 'text', 'email', 'password', 'number', 'tel', 'url' (default: 'text')
 * @param {string} label - Label text above input
 * @param {string} value - Input value (controlled component)
 * @param {function} onChange - Change handler
 * @param {string} placeholder - Placeholder text
 * @param {string} error - Error message to display
 * @param {string} helperText - Helper text below input
 * @param {boolean} required - Mark as required field
 * @param {boolean} disabled - Disable input
 * @param {string} icon - Icon to display (left side)
 * @param {ReactNode} rightElement - Element to display on right (e.g., button)
 * @param {string} size - Input size: 'small', 'medium', 'large' (default: 'medium')
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Input
 * ----------------------
 * const [name, setName] = useState('');
 *
 * <Input
 *   label="Full Name"
 *   value={name}
 *   onChange={(e) => setName(e.target.value)}
 *   placeholder="Enter your name"
 *   required
 * />
 *
 * Example 2: Email with Validation
 * ---------------------------------
 * const [email, setEmail] = useState('');
 * const [error, setError] = useState('');
 *
 * const handleEmailChange = (e) => {
 *   const value = e.target.value;
 *   setEmail(value);
 *   if (!value.includes('@')) {
 *     setError('Please enter a valid email');
 *   } else {
 *     setError('');
 *   }
 * };
 *
 * <Input
 *   type="email"
 *   label="Email Address"
 *   value={email}
 *   onChange={handleEmailChange}
 *   error={error}
 *   icon="📧"
 * />
 *
 * Example 3: Password with Toggle
 * --------------------------------
 * const [password, setPassword] = useState('');
 * const [showPassword, setShowPassword] = useState(false);
 *
 * <Input
 *   type={showPassword ? 'text' : 'password'}
 *   label="Password"
 *   value={password}
 *   onChange={(e) => setPassword(e.target.value)}
 *   icon="🔒"
 *   rightElement={
 *     <button onClick={() => setShowPassword(!showPassword)}>
 *       {showPassword ? '👁️' : '👁️‍🗨️'}
 *     </button>
 *   }
 * />
 *
 * Example 4: Search Input
 * ------------------------
 * <Input
 *   placeholder="Search..."
 *   value={search}
 *   onChange={(e) => setSearch(e.target.value)}
 *   icon="🔍"
 *   helperText="Search by name or email"
 * />
 */

import './Input.css';

function Input({
  type = 'text',
  label,
  value,
  onChange,
  placeholder,
  error,
  helperText,
  required = false,
  disabled = false,
  icon,
  rightElement,
  size = 'medium',
  ...rest
}) {
  return (
    <div className="input-container">
      {/* Label */}
      {label && (
        <label className="input-label">
          {label}
          {required && <span className="input-required">*</span>}
        </label>
      )}

      {/* Input Wrapper */}
      <div className={`input-wrapper input-${size} ${error ? 'error' : ''} ${disabled ? 'disabled' : ''}`}>
        {icon && <span className="input-icon-left">{icon}</span>}

        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className="input-field"
          {...rest}
        />

        {rightElement && (
          <div className="input-right-element">
            {rightElement}
          </div>
        )}
      </div>

      {/* Helper Text or Error */}
      {error && <p className="input-error-text">{error}</p>}
      {!error && helperText && <p className="input-helper-text">{helperText}</p>}
    </div>
  );
}

export default Input;
