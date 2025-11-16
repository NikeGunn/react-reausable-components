/**
 * 🎯 TABS COMPONENT
 *
 * Tabbed interface for organizing content into separate views.
 * Perfect for: settings pages, product details, dashboards
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {Array} tabs - Array of {label: string, content: ReactNode, icon?: string}
 * @param {number} defaultTab - Index of default active tab (default: 0)
 * @param {function} onChange - Callback when tab changes (receives index)
 * @param {string} variant - Style variant: 'default', 'pills', 'underline' (default: 'default')
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Tabs
 * ----------------------
 * const tabs = [
 *   { label: "Profile", content: <div>Profile content here</div> },
 *   { label: "Settings", content: <div>Settings content here</div> },
 *   { label: "History", content: <div>History content here</div> }
 * ];
 *
 * <Tabs tabs={tabs} />
 *
 * Example 2: Tabs with Icons
 * ---------------------------
 * const tabs = [
 *   { label: "Home", icon: "🏠", content: <HomePage /> },
 *   { label: "Profile", icon: "👤", content: <ProfilePage /> },
 *   { label: "Settings", icon: "⚙️", content: <SettingsPage /> }
 * ];
 *
 * <Tabs tabs={tabs} variant="pills" />
 *
 * Example 3: With Change Handler
 * -------------------------------
 * const handleTabChange = (index) => {
 *   console.log('Changed to tab:', index);
 * };
 *
 * <Tabs tabs={tabs} onChange={handleTabChange} defaultTab={1} />
 *
 * Example 4: Different Styles
 * ----------------------------
 * <Tabs tabs={tabs} variant="underline" />
 * <Tabs tabs={tabs} variant="pills" />
 * <Tabs tabs={tabs} variant="default" />
 */

import { useState } from 'react';
import './Tabs.css';

function Tabs({ tabs, defaultTab = 0, onChange, variant = 'default' }) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  const handleTabClick = (index) => {
    setActiveTab(index);
    if (onChange) {
      onChange(index);
    }
  };

  return (
    <div className="tabs-container">
      {/* Tab Headers */}
      <div className={`tabs-header tabs-${variant}`}>
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`tab-button ${activeTab === index ? 'active' : ''}`}
            onClick={() => handleTabClick(index)}
            aria-selected={activeTab === index}
          >
            {tab.icon && <span className="tab-icon">{tab.icon}</span>}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tabs-content">
        {tabs[activeTab] && (
          <div className="tab-panel" key={activeTab}>
            {tabs[activeTab].content}
          </div>
        )}
      </div>
    </div>
  );
}

export default Tabs;
