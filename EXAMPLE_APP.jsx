/**
 * 🎨 COMPONENT SHOWCASE - Example App
 *
 * This file demonstrates how to use all 20 components together
 * in a real-world application. Copy and modify as needed!
 */

import { useState } from 'react';
import {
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
  Modal,
  Tooltip,
  Accordion,
  Tabs,
  Dropdown,
  Input,
  Toast,
  Toggle,
  Pagination,
  useToast
} from './components';

function ComponentShowcase() {
  // State management
  const [loading, setLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { toasts, addToast } = useToast();

  // Sample data
  const breadcrumbItems = [
    { label: 'Home', href: '/', icon: '🏠' },
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Components' }
  ];

  const tableColumns = [
    { key: 'id', header: 'ID', sortable: true },
    { key: 'name', header: 'Name', sortable: true },
    { key: 'email', header: 'Email' },
    {
      key: 'status',
      header: 'Status',
      render: (status) => (
        <Badge variant={status === 'Active' ? 'success' : 'danger'}>
          {status}
        </Badge>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, row) => (
        <Button size="small" onClick={() => handleEdit(row)}>
          Edit
        </Button>
      )
    }
  ];

  const tableData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'Active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', status: 'Inactive' }
  ];

  const handleEdit = (row) => {
    addToast('Edit User', `Editing ${row.name}`, 'info');
  };

  const simulateUpload = () => {
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          addToast('Success!', 'Upload complete', 'success');
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Toast Notifications */}
      <Toast toasts={toasts} position="top-right" />

      {/* Header Section */}
      <div style={{ marginBottom: '30px' }}>
        <Breadcrumb items={breadcrumbItems} separator="→" />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
          <h1>Component Showcase 🎨</h1>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button icon="📱" onClick={() => setDrawerOpen(true)}>
              Open Menu
            </Button>
            <Button variant="secondary" icon="💾" onClick={() => addToast('Info', 'Save clicked', 'info')}>
              Save
            </Button>
          </div>
        </div>
      </div>

      {/* Alert Section */}
      {showAlert && (
        <Alert
          type="info"
          title="Welcome!"
          dismissible
          onClose={() => setShowAlert(false)}
        >
          This is a showcase of all 20 reusable components. Explore and interact!
        </Alert>
      )}

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <Card hoverable variant="elevated">
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', margin: '0', color: '#3b82f6' }}>1,234</h2>
            <p style={{ color: '#6b7280', margin: '8px 0' }}>Total Users</p>
            <Badge variant="success">↑ 12%</Badge>
          </div>
        </Card>

        <Card hoverable variant="elevated">
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', margin: '0', color: '#10b981' }}>567</h2>
            <p style={{ color: '#6b7280', margin: '8px 0' }}>Active Projects</p>
            <Badge variant="info">↑ 8%</Badge>
          </div>
        </Card>

        <Card hoverable variant="elevated">
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', margin: '0', color: '#f59e0b' }}>89</h2>
            <p style={{ color: '#6b7280', margin: '8px 0' }}>Pending Tasks</p>
            <Badge variant="warning">→ 0%</Badge>
          </div>
        </Card>
      </div>

      {/* Progress Section */}
      <Card title="Upload Progress" style={{ marginBottom: '30px' }}>
        <ProgressBar
          value={uploadProgress}
          label="File Upload"
          color="success"
          animated={uploadProgress > 0 && uploadProgress < 100}
        />
        <Button
          onClick={simulateUpload}
          disabled={uploadProgress > 0 && uploadProgress < 100}
          style={{ marginTop: '16px' }}
        >
          {uploadProgress === 100 ? 'Upload Again' : 'Start Upload'}
        </Button>
      </Card>

      {/* Table Section */}
      <Card title="Users Table" style={{ marginBottom: '30px' }}>
        {loading ? (
          <Skeleton variant="rectangular" height="300px" />
        ) : (
          <Table
            columns={tableColumns}
            data={tableData}
            striped
            hoverable
            selectable
          />
        )}
        <div style={{ marginTop: '16px' }}>
          <Button
            size="small"
            variant="ghost"
            onClick={() => setLoading(!loading)}
          >
            Toggle Loading
          </Button>
        </div>
      </Card>

      {/* Tabs Section */}
      <Card style={{ marginBottom: '30px' }}>
        <Tabs
          tabs={[
            {
              label: 'Overview',
              icon: '📊',
              content: (
                <div>
                  <h3>Dashboard Overview</h3>
                  <p>Here you can see all your important metrics and statistics.</p>
                  <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                    <Badge variant="success" dot>Online</Badge>
                    <Badge variant="warning">Pro Plan</Badge>
                    <Badge variant="info" pill>Beta</Badge>
                  </div>
                </div>
              )
            },
            {
              label: 'Settings',
              icon: '⚙️',
              content: (
                <div>
                  <h3>Settings</h3>
                  <Input label="Username" placeholder="Enter username" />
                  <Input label="Email" type="email" placeholder="Enter email" />
                  <Toggle /> <span>Enable notifications</span>
                </div>
              )
            },
            {
              label: 'Activity',
              icon: '📈',
              content: (
                <div>
                  <h3>Recent Activity</h3>
                  <Accordion
                    items={[
                      { title: 'Today', content: '5 new activities' },
                      { title: 'Yesterday', content: '12 activities completed' },
                      { title: 'Last Week', content: '45 total activities' }
                    ]}
                  />
                </div>
              )
            }
          ]}
          variant="pills"
        />
      </Card>

      {/* Button Showcase */}
      <Card title="Button Variants" style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="success">Success</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
          <Button size="small">Small</Button>
          <Button size="medium">Medium</Button>
          <Button size="large">Large</Button>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button icon="💾">With Icon</Button>
          <Button iconRight="→">Icon Right</Button>
          <Button loading>Loading</Button>
        </div>
      </Card>

      {/* Spinner Variants */}
      <Card title="Loading Indicators" style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', gap: '30px', alignItems: 'center', flexWrap: 'wrap' }}>
          <Spinner variant="circular" text="Circular" />
          <Spinner variant="dots" text="Dots" />
          <Spinner variant="bars" text="Bars" />
          <Spinner variant="pulse" text="Pulse" />
          <Spinner variant="ring" text="Ring" />
        </div>
      </Card>

      {/* Modal Trigger */}
      <Card style={{ marginBottom: '30px' }}>
        <Button onClick={() => setModalOpen(true)}>
          Open Modal Dialog
        </Button>
      </Card>

      {/* Pagination */}
      <Pagination currentPage={1} totalPages={10} onPageChange={(page) => console.log(page)} />

      {/* Drawer Component */}
      <Drawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Navigation Menu"
        position="left"
        footer={
          <Button fullWidth variant="danger" onClick={() => setDrawerOpen(false)}>
            Close Menu
          </Button>
        }
      >
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <a href="#" style={{ padding: '12px', textDecoration: 'none', color: '#1f2937', borderRadius: '6px', backgroundColor: '#f3f4f6' }}>
            🏠 Dashboard
          </a>
          <a href="#" style={{ padding: '12px', textDecoration: 'none', color: '#1f2937' }}>
            👤 Profile
          </a>
          <a href="#" style={{ padding: '12px', textDecoration: 'none', color: '#1f2937' }}>
            ⚙️ Settings
          </a>
          <a href="#" style={{ padding: '12px', textDecoration: 'none', color: '#1f2937' }}>
            📊 Analytics
          </a>
          <a href="#" style={{ padding: '12px', textDecoration: 'none', color: '#1f2937' }}>
            💬 Messages
          </a>
        </nav>

        <div style={{ marginTop: '30px', padding: '16px', backgroundColor: '#eff6ff', borderRadius: '8px' }}>
          <Badge variant="info" pill>Pro User</Badge>
          <p style={{ marginTop: '8px', fontSize: '0.9rem', color: '#6b7280' }}>
            You have access to all premium features!
          </p>
        </div>
      </Drawer>

      {/* Modal Component */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Example Modal"
        size="medium"
        footer={
          <>
            <Button variant="primary" onClick={() => {
              addToast('Confirmed!', 'Action confirmed', 'success');
              setModalOpen(false);
            }}>
              Confirm
            </Button>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
          </>
        }
      >
        <p>This is a modal dialog with a header, body, and footer.</p>
        <p>You can put any content here including forms, images, or other components.</p>

        <Dropdown
          label="Select Option"
          options={[
            { value: 'option1', label: 'Option 1' },
            { value: 'option2', label: 'Option 2' },
            { value: 'option3', label: 'Option 3' }
          ]}
          value=""
          onChange={(val) => console.log(val)}
        />
      </Modal>
    </div>
  );
}

export default ComponentShowcase;
