/**
 * 🎯 DROPDOWN COMPONENT
 *
 * Custom select/dropdown menu with search capability.
 * Perfect for: selects, navigation menus, action menus
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {Array} options - Array of {value: any, label: string, icon?: string}
 * @param {any} value - Currently selected value
 * @param {function} onChange - Called with selected option's value
 * @param {string} placeholder - Placeholder text (default: 'Select...')
 * @param {boolean} searchable - Enable search filter (default: false)
 * @param {boolean} disabled - Disable dropdown (default: false)
 * @param {string} label - Label above dropdown
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Dropdown
 * --------------------------
 * const [selected, setSelected] = useState('');
 * const options = [
 *   { value: 'react', label: 'React' },
 *   { value: 'vue', label: 'Vue' },
 *   { value: 'angular', label: 'Angular' }
 * ];
 *
 * <Dropdown
 *   options={options}
 *   value={selected}
 *   onChange={setSelected}
 *   placeholder="Select a framework"
 * />
 *
 * Example 2: With Icons
 * ----------------------
 * const options = [
 *   { value: 'edit', label: 'Edit', icon: '✏️' },
 *   { value: 'delete', label: 'Delete', icon: '🗑️' },
 *   { value: 'share', label: 'Share', icon: '🔗' }
 * ];
 *
 * <Dropdown options={options} value={action} onChange={setAction} />
 *
 * Example 3: Searchable Dropdown
 * -------------------------------
 * <Dropdown
 *   options={countries}
 *   value={selectedCountry}
 *   onChange={setSelectedCountry}
 *   searchable={true}
 *   placeholder="Search countries..."
 * />
 *
 * Example 4: With Label
 * ----------------------
 * <Dropdown
 *   label="Select Language"
 *   options={languages}
 *   value={language}
 *   onChange={setLanguage}
 * />
 */

import { useState, useRef, useEffect } from 'react';
import './Dropdown.css';

function Dropdown({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  searchable = false,
  disabled = false,
  label
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter options based on search
  const filteredOptions = searchable
    ? options.filter(option =>
      option.label.toLowerCase().includes(searchTerm.toLowerCase())
    )
    : options;

  const selectedOption = options.find(opt => opt.value === value);

  const handleSelect = (option) => {
    onChange(option.value);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className="dropdown-container" ref={dropdownRef}>
      {label && <label className="dropdown-label">{label}</label>}

      <button
        className={`dropdown-trigger ${isOpen ? 'open' : ''}`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
      >
        <span className="dropdown-trigger-content">
          {selectedOption ? (
            <>
              {selectedOption.icon && <span className="dropdown-icon">{selectedOption.icon}</span>}
              <span>{selectedOption.label}</span>
            </>
          ) : (
            <span className="dropdown-placeholder">{placeholder}</span>
          )}
        </span>
        <span className={`dropdown-arrow ${isOpen ? 'open' : ''}`}>▼</span>
      </button>

      {isOpen && (
        <div className="dropdown-menu">
          {searchable && (
            <div className="dropdown-search">
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                autoFocus
              />
            </div>
          )}

          <div className="dropdown-options">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <button
                  key={option.value}
                  className={`dropdown-option ${option.value === value ? 'selected' : ''}`}
                  onClick={() => handleSelect(option)}
                >
                  {option.icon && <span className="dropdown-icon">{option.icon}</span>}
                  <span>{option.label}</span>
                  {option.value === value && <span className="check-mark">✓</span>}
                </button>
              ))
            ) : (
              <div className="dropdown-no-results">No results found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dropdown;
