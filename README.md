# 🎨 Reusable React Components Library

A comprehensive collection of **20 production-ready React components** designed for maximum productivity and reusability. Built following industry best practices with detailed documentation and copy-paste-ready examples.

---

## 📦 What's Included

### **Original Components (10)**
1. **Accordion** - Collapsible content sections
2. **Tabs** - Tabbed interface organizer
3. **Dropdown** - Searchable select menu
4. **Input** - Enhanced form input
5. **Modal** - Popup dialog overlay
6. **Toast** - Notification messages
7. **Tooltip** - Hover information
8. **Toggle** - Switch/checkbox toggle
9. **Pagination** - Page navigation
10. **Loader** - Loading indicator

### **New Components (10) - Senior Developer Essentials**
11. **Button** - Versatile action button with variants
12. **Card** - Content container with flexible layouts
13. **Table** - Data grid with sorting & selection
14. **Skeleton** - Loading placeholders
15. **Badge** - Status indicators and labels
16. **Breadcrumb** - Navigation hierarchy
17. **Alert** - Feedback messages
18. **ProgressBar** - Task completion indicator
19. **Spinner** - Advanced loading animations
20. **Drawer** - Slide-in side panel

---

## 🚀 Quick Start

### Installation
Simply copy the component folders you need into your React project.

### Usage
```javascript
// Import individual components
import { Button, Card, Table } from './components';

// Or import from specific folders
import Button from './components/Button/Button';
```

---

## 📚 Component Documentation

### 1. **Button** 🔘
Versatile button with multiple variants, sizes, and loading states.

**Key Features:**
- 6 variants: primary, secondary, success, danger, ghost, link
- 3 sizes: small, medium, large
- Loading state with spinner
- Icon support (left/right)
- Full-width option

**Quick Example:**
```jsx
<Button variant="primary" loading={loading} onClick={handleSubmit}>
  Save Data
</Button>
```

---

### 2. **Card** 🎴
Flexible container for grouping related content.

**Key Features:**
- Optional header, image, footer sections
- 3 variants: default, elevated, outlined
- Hoverable animation
- Clickable cards

**Quick Example:**
```jsx
<Card 
  title="Product Name"
  image={<img src="product.jpg" />}
  footer={<Button>Add to Cart</Button>}
>
  <p>Product description here...</p>
</Card>
```

---

### 3. **Table** 📊
Feature-rich data table with sorting and selection.

**Key Features:**
- Column sorting
- Row selection (single/multiple)
- Custom cell rendering
- Striped rows option
- Empty state handling

**Quick Example:**
```jsx
const columns = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'email', header: 'Email', sortable: true },
  { 
    key: 'status', 
    header: 'Status',
    render: (value) => <Badge variant={value === 'Active' ? 'success' : 'danger'}>{value}</Badge>
  }
];

<Table columns={columns} data={users} selectable striped />
```

---

### 4. **Skeleton** 💀
Loading placeholders for better perceived performance.

**Key Features:**
- 5 variants: text, title, circular, rectangular, card
- 2 animations: pulse, wave
- Multiple loading lines
- Pre-built card skeleton

**Quick Example:**
```jsx
{loading ? (
  <Skeleton variant="card" />
) : (
  <ProductCard product={product} />
)}
```

---

### 5. **Badge** 🏷️
Status indicators and count labels.

**Key Features:**
- 6 color variants
- 3 sizes
- Dot indicator option
- Pill shape
- Removable tags

**Quick Example:**
```jsx
<Badge variant="success">Active</Badge>
<Badge variant="danger" dot>Offline</Badge>
<Badge onRemove={() => removeTag('react')}>React</Badge>
```

---

### 6. **Breadcrumb** 🍞
Navigation hierarchy display.

**Key Features:**
- Custom separators
- Icon support
- Click handlers
- Responsive truncation
- Auto-highlight current page

**Quick Example:**
```jsx
const items = [
  { label: 'Home', href: '/', icon: '🏠' },
  { label: 'Products', href: '/products' },
  { label: 'Laptop' }
];

<Breadcrumb items={items} separator="→" />
```

---

### 7. **Alert** ⚠️
Contextual feedback messages.

**Key Features:**
- 4 types: info, success, warning, error
- 3 variants: soft, filled, outlined
- Dismissible option
- Custom icons
- Auto-dismiss support

**Quick Example:**
```jsx
<Alert type="success" title="Success!" dismissible>
  Your changes have been saved.
</Alert>
```

---

### 8. **ProgressBar** 📈
Visual progress indicator.

**Key Features:**
- Percentage display
- 5 color schemes
- Striped & animated options
- Gradient variant
- Custom labels

**Quick Example:**
```jsx
<ProgressBar 
  value={uploadProgress} 
  label="Uploading..." 
  color="success"
  animated
/>
```

---

### 9. **Spinner** ⚡
Advanced loading animations.

**Key Features:**
- 5 variants: circular, dots, bars, pulse, ring
- 3 sizes
- 5 colors
- Full-screen overlay option
- Loading text support

**Quick Example:**
```jsx
{loading && <Spinner fullScreen text="Loading data..." />}

// Or inline
<Spinner variant="dots" size="small" />
```

---

### 10. **Drawer** 📱
Slide-in side panel.

**Key Features:**
- 4 positions: left, right, top, bottom
- 4 sizes: small, medium, large, full
- Header & footer sections
- ESC key support
- Overlay click to close

**Quick Example:**
```jsx
<Drawer 
  isOpen={menuOpen}
  onClose={() => setMenuOpen(false)}
  position="left"
  title="Menu"
>
  <Navigation />
</Drawer>
```

---

## 🎯 Why These Components?

These 10 new components were specifically chosen because senior developers use them **constantly** to:

1. **Button** - Every app needs buttons with loading states
2. **Card** - Universal container for content organization
3. **Table** - Essential for data-heavy applications
4. **Skeleton** - Modern UX for loading states
5. **Badge** - Status indicators are everywhere
6. **Breadcrumb** - Navigation standard for complex apps
7. **Alert** - User feedback is critical
8. **ProgressBar** - File uploads, multi-step forms
9. **Spinner** - Better than default loaders
10. **Drawer** - Mobile-first navigation pattern

---

## 🏗️ Architecture Principles

All components follow these patterns:

### ✅ **Comprehensive Documentation**
- Detailed JSDoc comments
- 5+ real-world examples per component
- Clear prop descriptions

### ✅ **Flexible Props**
- Sensible defaults
- Multiple variants/sizes
- Optional customization

### ✅ **Accessibility**
- ARIA labels
- Keyboard navigation
- Screen reader support

### ✅ **Modern CSS**
- CSS animations
- Responsive design
- Dark mode support

### ✅ **Zero Dependencies**
- Pure React (hooks only)
- No external libraries
- Easy to customize

---

## 🎨 Design System

### Colors
```css
Primary:   #3b82f6 (Blue)
Success:   #10b981 (Green)
Warning:   #f59e0b (Orange)
Danger:    #ef4444 (Red)
Secondary: #6b7280 (Gray)
```

### Sizes
- **Small**: Compact, dense UIs
- **Medium**: Default, balanced
- **Large**: Emphasis, CTAs

---

## 📖 Usage Patterns

### Pattern 1: Form with Validation
```jsx
function ContactForm() {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await submitForm({ name });
      addToast('Success!', 'Form submitted', 'success');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="Contact Us">
      <form onSubmit={handleSubmit}>
        <Input
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={error}
          required
        />
        <Button type="submit" loading={loading} fullWidth>
          Submit
        </Button>
      </form>
    </Card>
  );
}
```

### Pattern 2: Data Table with Loading
```jsx
function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers().then(data => {
      setUsers(data);
      setLoading(false);
    });
  }, []);

  const columns = [
    { key: 'name', header: 'Name', sortable: true },
    { key: 'email', header: 'Email' },
    { 
      key: 'status', 
      header: 'Status',
      render: (status) => (
        <Badge variant={status === 'active' ? 'success' : 'danger'}>
          {status}
        </Badge>
      )
    }
  ];

  if (loading) {
    return <Skeleton variant="rectangular" height="400px" />;
  }

  return <Table columns={columns} data={users} striped hoverable />;
}
```

### Pattern 3: Multi-Step Process
```jsx
function FileUploader() {
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <Card>
      <Breadcrumb items={[
        { label: 'Select File' },
        { label: 'Upload' },
        { label: 'Complete' }
      ]} />
      
      <ProgressBar 
        value={(step / 3) * 100}
        label={`Step ${step} of 3`}
      />
      
      {step === 2 && (
        <ProgressBar
          value={progress}
          label="Uploading..."
          color="success"
          animated
        />
      )}
    </Card>
  );
}
```

---

## 🔧 Customization

All components are designed to be easily customized:

1. **CSS Variables** - Modify colors globally
2. **Class Override** - Add custom CSS classes
3. **Style Props** - Pass inline styles
4. **Component Wrapping** - Extend functionality

Example:
```jsx
// Override with custom class
<Button className="my-custom-button">Click Me</Button>

// Override with inline styles
<Card style={{ maxWidth: '500px', margin: '0 auto' }}>
  Content
</Card>
```

---

## 📱 Responsive Design

All components are mobile-friendly:
- Responsive breakpoints
- Touch-friendly sizes
- Mobile-optimized animations
- Accessible on all devices

---

## 🌙 Dark Mode Support

Components include dark mode CSS:
```css
@media (prefers-color-scheme: dark) {
  /* Dark mode styles */
}
```

---

## 🤝 Component Combinations

### Shopping Cart
```jsx
<Drawer title="Cart" position="right">
  {cartItems.map(item => (
    <Card hoverable>
      <Badge variant="danger">${item.price}</Badge>
      {item.name}
    </Card>
  ))}
  <ProgressBar value={checkoutProgress} />
  <Button fullWidth>Checkout</Button>
</Drawer>
```

### Dashboard
```jsx
<>
  <Breadcrumb items={navItems} />
  <div style={{display: 'grid', gap: '20px'}}>
    <Card title="Stats">
      <ProgressBar value={75} label="Storage Used" />
      <Badge variant="success">Active</Badge>
    </Card>
    <Table columns={columns} data={data} />
  </div>
</>
```

---

## 📝 License

Free to use for personal and commercial projects. Attribution appreciated but not required.

---

## 🎉 Ready to Use!

All components are **copy-paste ready**. Just:
1. Copy the component folder you need
2. Import and use immediately
3. Customize as needed

**Happy Coding! 🚀**
