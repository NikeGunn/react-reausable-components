/**
 * 🎯 BREADCRUMB COMPONENT
 *
 * Navigation aid showing current page location in hierarchy.
 * Perfect for: multi-level navigation, e-commerce, documentation
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {Array} items - Array of {label: string, href?: string, icon?: string}
 * @param {string} separator - Separator between items: '/', '>', '→' (default: '/')
 * @param {function} onItemClick - Click handler (receives item)
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Breadcrumb
 * ---------------------------
 * const items = [
 *   { label: 'Home', href: '/' },
 *   { label: 'Products', href: '/products' },
 *   { label: 'Electronics', href: '/products/electronics' },
 *   { label: 'Laptop' }
 * ];
 *
 * <Breadcrumb items={items} />
 *
 * Example 2: With Custom Separator
 * ---------------------------------
 * <Breadcrumb items={items} separator="→" />
 * <Breadcrumb items={items} separator=">" />
 *
 * Example 3: With Icons
 * ---------------------
 * const items = [
 *   { label: 'Home', href: '/', icon: '🏠' },
 *   { label: 'Settings', href: '/settings', icon: '⚙️' },
 *   { label: 'Profile', icon: '👤' }
 * ];
 *
 * <Breadcrumb items={items} />
 *
 * Example 4: With React Router
 * ----------------------------
 * import { useNavigate } from 'react-router-dom';
 *
 * const navigate = useNavigate();
 *
 * const handleClick = (item) => {
 *   if (item.href) {
 *     navigate(item.href);
 *   }
 * };
 *
 * <Breadcrumb items={items} onItemClick={handleClick} />
 *
 * Example 5: Dynamic Breadcrumb
 * -----------------------------
 * const location = useLocation();
 * const paths = location.pathname.split('/').filter(Boolean);
 *
 * const items = paths.map((path, index) => ({
 *   label: path.charAt(0).toUpperCase() + path.slice(1),
 *   href: '/' + paths.slice(0, index + 1).join('/')
 * }));
 *
 * <Breadcrumb items={[{ label: 'Home', href: '/' }, ...items]} />
 *
 * Example 6: E-commerce Breadcrumb
 * ---------------------------------
 * const productBreadcrumb = [
 *   { label: 'Home', href: '/' },
 *   { label: 'Category', href: '/category' },
 *   { label: 'Subcategory', href: '/category/subcategory' },
 *   { label: product.name }
 * ];
 *
 * <Breadcrumb items={productBreadcrumb} />
 */

import './Breadcrumb.css';

function Breadcrumb({ items, separator = '/', onItemClick }) {
  const handleClick = (e, item, index) => {
    // Don't navigate if it's the last item (current page)
    if (index === items.length - 1) {
      e.preventDefault();
      return;
    }

    if (onItemClick) {
      e.preventDefault();
      onItemClick(item);
    }
  };

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb-list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isClickable = item.href || onItemClick;

          return (
            <li key={index} className="breadcrumb-item">
              {isClickable && !isLast ? (
                <a
                  href={item.href || '#'}
                  className="breadcrumb-link"
                  onClick={(e) => handleClick(e, item, index)}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.icon && <span className="breadcrumb-icon">{item.icon}</span>}
                  {item.label}
                </a>
              ) : (
                <span
                  className={`breadcrumb-text ${isLast ? 'breadcrumb-current' : ''}`}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.icon && <span className="breadcrumb-icon">{item.icon}</span>}
                  {item.label}
                </span>
              )}

              {!isLast && (
                <span className="breadcrumb-separator" aria-hidden="true">
                  {separator}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
