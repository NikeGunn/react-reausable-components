/**
 * 🎯 CARD COMPONENT
 *
 * Flexible container for grouping related content.
 * Perfect for: product cards, user profiles, dashboards, content sections
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {ReactNode} children - Card content
 * @param {string} title - Card title in header
 * @param {string} subtitle - Optional subtitle below title
 * @param {ReactNode} image - Image element (usually <img>)
 * @param {ReactNode} footer - Footer content (buttons, actions)
 * @param {boolean} hoverable - Add hover effect (default: false)
 * @param {boolean} bordered - Add border (default: true)
 * @param {function} onClick - Click handler (makes card clickable)
 * @param {string} variant - Style variant: 'default', 'elevated', 'outlined' (default: 'default')
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Card
 * ---------------------
 * <Card title="Card Title">
 *   <p>This is the card content.</p>
 * </Card>
 *
 * Example 2: Product Card
 * -----------------------
 * <Card
 *   image={<img src="product.jpg" alt="Product" />}
 *   title="Product Name"
 *   subtitle="$99.99"
 *   hoverable
 *   footer={
 *     <Button fullWidth>Add to Cart</Button>
 *   }
 * >
 *   <p>Product description goes here...</p>
 * </Card>
 *
 * Example 3: User Profile Card
 * ----------------------------
 * <Card
 *   image={<img src="avatar.jpg" alt="User" />}
 *   title="John Doe"
 *   subtitle="Software Developer"
 *   variant="elevated"
 *   footer={
 *     <>
 *       <Button variant="primary">Follow</Button>
 *       <Button variant="ghost">Message</Button>
 *     </>
 *   }
 * >
 *   <p>📍 San Francisco, CA</p>
 *   <p>💼 Tech Corp</p>
 * </Card>
 *
 * Example 4: Clickable Card
 * -------------------------
 * <Card
 *   title="Dashboard"
 *   hoverable
 *   onClick={() => navigate('/dashboard')}
 * >
 *   <p>View your analytics and reports</p>
 * </Card>
 *
 * Example 5: Stats Card
 * ---------------------
 * <Card
 *   variant="elevated"
 *   hoverable
 * >
 *   <h2 style={{margin: 0, fontSize: '2.5rem'}}>1,234</h2>
 *   <p style={{color: '#6b7280'}}>Total Users</p>
 *   <p style={{color: '#10b981'}}>↑ 12% from last month</p>
 * </Card>
 *
 * Example 6: Card with No Border
 * -------------------------------
 * <Card title="Clean Look" bordered={false}>
 *   <p>Card without border</p>
 * </Card>
 */

import './Card.css';

function Card({
  children,
  title,
  subtitle,
  image,
  footer,
  hoverable = false,
  bordered = true,
  onClick,
  variant = 'default',
  ...rest
}) {
  const isClickable = !!onClick;

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (
    <div
      className={`card card-${variant} ${hoverable ? 'card-hoverable' : ''} ${bordered ? 'card-bordered' : ''} ${isClickable ? 'card-clickable' : ''}`}
      onClick={handleClick}
      {...rest}
    >
      {/* Image */}
      {image && (
        <div className="card-image">
          {image}
        </div>
      )}

      {/* Header */}
      {(title || subtitle) && (
        <div className="card-header">
          {title && <h3 className="card-title">{title}</h3>}
          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
      )}

      {/* Body */}
      {children && (
        <div className="card-body">
          {children}
        </div>
      )}

      {/* Footer */}
      {footer && (
        <div className="card-footer">
          {footer}
        </div>
      )}
    </div>
  );
}

export default Card;
