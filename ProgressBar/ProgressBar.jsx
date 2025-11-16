/**
 * 🎯 PROGRESS BAR COMPONENT
 *
 * Visual indicator for task completion or loading progress.
 * Perfect for: file uploads, form steps, loading states, goals
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {number} value - Current progress value (0-100)
 * @param {string} label - Label text above progress bar
 * @param {boolean} showPercent - Show percentage text (default: true)
 * @param {string} size - Bar size: 'small', 'medium', 'large' (default: 'medium')
 * @param {string} color - Bar color: 'primary', 'success', 'warning', 'danger', 'purple' (default: 'primary')
 * @param {boolean} striped - Add striped pattern (default: false)
 * @param {boolean} animated - Animate stripes (default: false)
 * @param {string} variant - Style: 'default', 'gradient' (default: 'default')
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Progress Bar
 * -----------------------------
 * <ProgressBar value={60} />
 *
 * Example 2: File Upload Progress
 * --------------------------------
 * const [uploadProgress, setUploadProgress] = useState(0);
 *
 * const handleUpload = async (file) => {
 *   // Simulate upload
 *   const interval = setInterval(() => {
 *     setUploadProgress(prev => {
 *       if (prev >= 100) {
 *         clearInterval(interval);
 *         return 100;
 *       }
 *       return prev + 10;
 *     });
 *   }, 500);
 * };
 *
 * <ProgressBar
 *   value={uploadProgress}
 *   label="Uploading file..."
 *   color="success"
 * />
 *
 * Example 3: Multi-step Form
 * --------------------------
 * const currentStep = 2;
 * const totalSteps = 4;
 * const progress = (currentStep / totalSteps) * 100;
 *
 * <ProgressBar
 *   value={progress}
 *   label={`Step ${currentStep} of ${totalSteps}`}
 *   color="primary"
 *   size="large"
 * />
 *
 * Example 4: Animated Loading
 * ---------------------------
 * <ProgressBar
 *   value={75}
 *   striped
 *   animated
 *   label="Processing..."
 * />
 *
 * Example 5: Different Colors
 * ---------------------------
 * <ProgressBar value={30} color="danger" label="Storage almost full" />
 * <ProgressBar value={60} color="warning" label="Medium priority" />
 * <ProgressBar value={90} color="success" label="Almost complete" />
 *
 * Example 6: Without Percentage
 * -----------------------------
 * <ProgressBar value={45} showPercent={false} label="Loading..." />
 *
 * Example 7: Gradient Style
 * -------------------------
 * <ProgressBar
 *   value={70}
 *   variant="gradient"
 *   color="purple"
 *   size="large"
 * />
 *
 * Example 8: Goal Tracker
 * -----------------------
 * const goalProgress = (currentAmount / goalAmount) * 100;
 *
 * <ProgressBar
 *   value={goalProgress}
 *   label={`$${currentAmount} of $${goalAmount} raised`}
 *   color="success"
 *   size="large"
 * />
 */

import './ProgressBar.css';

function ProgressBar({
  value = 0,
  label,
  showPercent = true,
  size = 'medium',
  color = 'primary',
  striped = false,
  animated = false,
  variant = 'default'
}) {
  // Ensure value is between 0 and 100
  const clampedValue = Math.min(Math.max(value, 0), 100);

  return (
    <div className="progress-container">
      {(label || showPercent) && (
        <div className="progress-header">
          {label && <span className="progress-label">{label}</span>}
          {showPercent && <span className="progress-percent">{Math.round(clampedValue)}%</span>}
        </div>
      )}

      <div className={`progress-bar-wrapper progress-${size}`}>
        <div
          className={`progress-bar progress-${color} ${variant === 'gradient' ? 'progress-gradient' : ''} ${striped ? 'progress-striped' : ''} ${animated ? 'progress-animated' : ''}`}
          style={{ width: `${clampedValue}%` }}
          role="progressbar"
          aria-valuenow={clampedValue}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          {/* Inner text for accessibility */}
          <span className="progress-sr-only">{Math.round(clampedValue)}% complete</span>
        </div>
      </div>
    </div>
  );
}

export default ProgressBar;
