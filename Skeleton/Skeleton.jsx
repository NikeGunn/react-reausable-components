/**
 * 🎯 SKELETON LOADER COMPONENT
 *
 * Placeholder for loading content - better UX than spinners.
 * Perfect for: loading states, async data, images, text blocks
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {string} variant - Type: 'text', 'title', 'circular', 'rectangular', 'card' (default: 'text')
 * @param {string} width - Width (CSS value) (default: '100%')
 * @param {string} height - Height (CSS value) (default: auto based on variant)
 * @param {number} count - Number of skeleton lines (for text variant) (default: 1)
 * @param {string} animation - Animation: 'pulse', 'wave', 'none' (default: 'pulse')
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Loading Text
 * -----------------------
 * <Skeleton variant="text" count={3} />
 *
 * Example 2: Loading Profile Card
 * -------------------------------
 * {loading ? (
 *   <div>
 *     <Skeleton variant="circular" width="80px" height="80px" />
 *     <Skeleton variant="title" width="200px" />
 *     <Skeleton variant="text" count={2} />
 *   </div>
 * ) : (
 *   <UserProfile data={userData} />
 * )}
 *
 * Example 3: Loading Product Card
 * --------------------------------
 * {loading ? (
 *   <Skeleton variant="card" />
 * ) : (
 *   <ProductCard product={product} />
 * )}
 *
 * Example 4: Loading Table
 * ------------------------
 * {loading ? (
 *   <div>
 *     <Skeleton variant="rectangular" height="40px" />
 *     <Skeleton variant="text" count={5} />
 *   </div>
 * ) : (
 *   <Table data={data} />
 * )}
 *
 * Example 5: Wave Animation
 * -------------------------
 * <Skeleton variant="rectangular" height="200px" animation="wave" />
 *
 * Example 6: Custom Skeleton Layout
 * ----------------------------------
 * <div style={{display: 'flex', gap: '20px'}}>
 *   <Skeleton variant="rectangular" width="300px" height="200px" />
 *   <div style={{flex: 1}}>
 *     <Skeleton variant="title" />
 *     <Skeleton variant="text" count={3} />
 *     <Skeleton variant="rectangular" width="120px" height="40px" />
 *   </div>
 * </div>
 */

import './Skeleton.css';

function Skeleton({
  variant = 'text',
  width = '100%',
  height,
  count = 1,
  animation = 'pulse'
}) {
  // Default heights for variants
  const defaultHeights = {
    text: '16px',
    title: '28px',
    circular: '40px',
    rectangular: '200px',
    card: '300px'
  };

  const skeletonHeight = height || defaultHeights[variant];

  // For card variant, render a complete card skeleton
  if (variant === 'card') {
    return (
      <div className={`skeleton-card skeleton-${animation}`}>
        <div className="skeleton-card-image"></div>
        <div className="skeleton-card-content">
          <div className="skeleton-element skeleton-title" style={{ width: '70%' }}></div>
          <div className="skeleton-element skeleton-text" style={{ width: '100%' }}></div>
          <div className="skeleton-element skeleton-text" style={{ width: '90%' }}></div>
          <div className="skeleton-element skeleton-text" style={{ width: '60%' }}></div>
        </div>
      </div>
    );
  }

  // For circular variant
  if (variant === 'circular') {
    return (
      <div
        className={`skeleton-element skeleton-circular skeleton-${animation}`}
        style={{ width, height: skeletonHeight }}
      ></div>
    );
  }

  // For text/title/rectangular variants with count
  return (
    <div className="skeleton-container">
      {[...Array(count)].map((_, index) => (
        <div
          key={index}
          className={`skeleton-element skeleton-${variant} skeleton-${animation}`}
          style={{
            width: index === count - 1 && count > 1 ? '80%' : width,
            height: skeletonHeight
          }}
        ></div>
      ))}
    </div>
  );
}

export default Skeleton;
