/**
 * 🎯 BADGE COMPONENT
 *
 * Small status/count indicator for labeling and categorization.
 * Perfect for: notifications, status labels, tags, counts
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {ReactNode} children - Badge content (text/number)
 * @param {string} variant - Style: 'default', 'success', 'warning', 'danger', 'info', 'purple' (default: 'default')
 * @param {string} size - Size: 'small', 'medium', 'large' (default: 'medium')
 * @param {boolean} dot - Show as dot indicator (default: false)
 * @param {boolean} pill - Pill shaped badge (default: false)
 * @param {function} onRemove - Show remove button and handle click
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Status Badges
 * ------------------------
 * <Badge variant="success">Active</Badge>
 * <Badge variant="danger">Inactive</Badge>
 * <Badge variant="warning">Pending</Badge>
 * <Badge variant="info">In Review</Badge>
 *
 * Example 2: Notification Count
 * -----------------------------
 * <div style={{position: 'relative', display: 'inline-block'}}>
 *   <button>Messages</button>
 *   <Badge variant="danger" size="small"
 *          style={{position: 'absolute', top: '-8px', right: '-8px'}}>
 *     5
 *   </Badge>
 * </div>
 *
 * Example 3: Tags with Remove
 * ---------------------------
 * const [tags, setTags] = useState(['React', 'JavaScript', 'CSS']);
 *
 * {tags.map(tag => (
 *   <Badge
 *     key={tag}
 *     variant="default"
 *     pill
 *     onRemove={() => setTags(tags.filter(t => t !== tag))}
 *   >
 *     {tag}
 *   </Badge>
 * ))}
 *
 * Example 4: Dot Indicators
 * -------------------------
 * <Badge dot variant="success">Online</Badge>
 * <Badge dot variant="danger">Offline</Badge>
 * <Badge dot variant="warning">Away</Badge>
 *
 * Example 5: Different Sizes
 * --------------------------
 * <Badge size="small">Small</Badge>
 * <Badge size="medium">Medium</Badge>
 * <Badge size="large">Large</Badge>
 *
 * Example 6: Pill Badges
 * ----------------------
 * <Badge pill variant="purple">New Feature</Badge>
 * <Badge pill variant="info">Beta</Badge>
 *
 * Example 7: User Roles
 * ---------------------
 * const getRoleBadge = (role) => {
 *   const variants = {
 *     admin: 'danger',
 *     moderator: 'warning',
 *     user: 'default'
 *   };
 *   return <Badge variant={variants[role]}>{role}</Badge>;
 * };
 */

import './Badge.css';

function Badge({
  children,
  variant = 'default',
  size = 'medium',
  dot = false,
  pill = false,
  onRemove,
  ...rest
}) {
  return (
    <span
      className={`badge badge-${variant} badge-${size} ${pill ? 'badge-pill' : ''} ${dot ? 'badge-dot' : ''}`}
      {...rest}
    >
      {dot && <span className="badge-dot-indicator"></span>}
      <span className="badge-content">{children}</span>
      {onRemove && (
        <button
          className="badge-remove"
          onClick={onRemove}
          aria-label="Remove"
        >
          ×
        </button>
      )}
    </span>
  );
}

export default Badge;
