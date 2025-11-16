/**
 * 📦 COMPONENT INDEX
 *
 * Easy import file for all components.
 * Copy this to your src/components/ folder for easier imports.
 *
 * USAGE:
 * Instead of:
 *   import Modal from './components/Modal/Modal';
 *   import Tooltip from './components/Tooltip/Tooltip';
 *
 * You can do:
 *   import { Modal, Tooltip } from './components';
 */

// ============================================
// ORIGINAL COMPONENTS
// ============================================
import Modal from './Modal/Modal';
import Tooltip from './Tooltip/Tooltip';
import Accordion from './Accordion/Accordion';
import Tabs from './Tabs/Tabs';
import Dropdown from './Dropdown/Dropdown';
import Loader from './Loader/Loader';
import Toast from './Toast/Toast';
import Input from './Input/Input';
import Toggle from './Toggle/Toggle';
import Pagination from './Pagination/Pagination';

// ============================================
// NEW COMPONENTS (Top 10 Most Used by Senior Developers)
// ============================================
import Button from './Button/Button';
import Card from './Card/Card';
import Table from './Table/Table';
import Skeleton from './Skeleton/Skeleton';
import Badge from './Badge/Badge';
import Breadcrumb from './Breadcrumb/Breadcrumb';
import Alert from './Alert/Alert';
import ProgressBar from './ProgressBar/ProgressBar';
import Spinner from './Spinner/Spinner';
import Drawer from './Drawer/Drawer';

// ============================================
// HOOKS
// ============================================
import { useToast } from './Toast/useToast';

// ============================================
// EXPORT ALL COMPONENTS
// ============================================
export {
  // Original Components
  Modal,
  Tooltip,
  Accordion,
  Tabs,
  Dropdown,
  Loader,
  Toast,
  Input,
  Toggle,
  Pagination,

  // New Components
  Button,
  Card,
  Table,
  Skeleton,
  Badge,
  Breadcrumb,
  Alert,
  ProgressBar,
  Spinner,
  Drawer,

  // Hooks
  useToast
};

// ============================================
// DEFAULT EXPORT (All components in one object)
// ============================================
export default {
  // Original Components
  Modal,
  Tooltip,
  Accordion,
  Tabs,
  Dropdown,
  Loader,
  Toast,
  Input,
  Toggle,
  Pagination,

  // New Components
  Button,
  Card,
  Table,
  Skeleton,
  Badge,
  Breadcrumb,
  Alert,
  ProgressBar,
  Spinner,
  Drawer
};
