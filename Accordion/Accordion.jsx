/**
 * 🎯 ACCORDION COMPONENT
 *
 * Collapsible content sections - click to expand/collapse.
 * Perfect for: FAQs, settings panels, organized content
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {Array} items - Array of {title: string, content: ReactNode}
 * @param {boolean} allowMultiple - Allow multiple sections open (default: false)
 * @param {number} defaultOpen - Index of default open item (default: null)
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: FAQ Accordion
 * -------------------------
 * const faqItems = [
 *   {
 *     title: "What is React?",
 *     content: "React is a JavaScript library for building user interfaces."
 *   },
 *   {
 *     title: "How do I install React?",
 *     content: "Use npm create vite@latest or npx create-react-app"
 *   },
 *   {
 *     title: "Is React free?",
 *     content: "Yes, React is open source and free to use."
 *   }
 * ];
 *
 * <Accordion items={faqItems} />
 *
 * Example 2: Multiple Open Sections
 * ----------------------------------
 * <Accordion items={faqItems} allowMultiple={true} />
 *
 * Example 3: With Default Open Item
 * ----------------------------------
 * <Accordion items={faqItems} defaultOpen={0} />
 *
 * Example 4: Settings Accordion
 * ------------------------------
 * const settingsItems = [
 *   {
 *     title: "Account Settings",
 *     content: (
 *       <div>
 *         <label>Username: <input type="text" /></label>
 *         <label>Email: <input type="email" /></label>
 *       </div>
 *     )
 *   },
 *   {
 *     title: "Privacy Settings",
 *     content: <div>Privacy controls here...</div>
 *   }
 * ];
 *
 * <Accordion items={settingsItems} allowMultiple={true} />
 */

import { useState } from 'react';
import './Accordion.css';

function Accordion({ items, allowMultiple = false, defaultOpen = null }) {
  const [openIndexes, setOpenIndexes] = useState(
    defaultOpen !== null ? [defaultOpen] : []
  );

  const toggleItem = (index) => {
    if (allowMultiple) {
      // Allow multiple sections open
      setOpenIndexes(prev =>
        prev.includes(index)
          ? prev.filter(i => i !== index)
          : [...prev, index]
      );
    } else {
      // Only one section open at a time
      setOpenIndexes(prev =>
        prev.includes(index) ? [] : [index]
      );
    }
  };

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = openIndexes.includes(index);

        return (
          <div key={index} className="accordion-item">
            <button
              className={`accordion-header ${isOpen ? 'active' : ''}`}
              onClick={() => toggleItem(index)}
              aria-expanded={isOpen}
            >
              <span>{item.title}</span>
              <span className={`accordion-icon ${isOpen ? 'open' : ''}`}>
                ▼
              </span>
            </button>

            <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
              <div className="accordion-content-inner">
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Accordion;
