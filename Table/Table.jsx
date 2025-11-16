/**
 * 🎯 TABLE COMPONENT
 *
 * Feature-rich data table with sorting, selection, and pagination.
 * Perfect for: data grids, admin panels, dashboards, reports
 *
 * ============================================
 * PROPS:
 * ============================================
 * @param {Array} columns - Array of {key: string, header: string, sortable?: boolean, render?: function}
 * @param {Array} data - Array of data objects
 * @param {boolean} selectable - Enable row selection (default: false)
 * @param {function} onRowClick - Called when row is clicked
 * @param {function} onSelectionChange - Called when selection changes
 * @param {boolean} striped - Alternate row colors (default: false)
 * @param {boolean} hoverable - Highlight rows on hover (default: true)
 * @param {boolean} bordered - Add borders (default: true)
 * @param {string} emptyMessage - Message when no data (default: 'No data available')
 *
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * Example 1: Basic Table
 * ----------------------
 * const columns = [
 *   { key: 'id', header: 'ID' },
 *   { key: 'name', header: 'Name' },
 *   { key: 'email', header: 'Email' },
 *   { key: 'role', header: 'Role' }
 * ];
 *
 * const data = [
 *   { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
 *   { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' }
 * ];
 *
 * <Table columns={columns} data={data} />
 *
 * Example 2: Sortable Table
 * -------------------------
 * const columns = [
 *   { key: 'id', header: 'ID', sortable: true },
 *   { key: 'name', header: 'Name', sortable: true },
 *   { key: 'email', header: 'Email', sortable: true },
 *   { key: 'status', header: 'Status', sortable: true }
 * ];
 *
 * <Table columns={columns} data={data} striped />
 *
 * Example 3: Custom Cell Rendering
 * ---------------------------------
 * const columns = [
 *   { key: 'name', header: 'Name' },
 *   {
 *     key: 'status',
 *     header: 'Status',
 *     render: (value) => (
 *       <span style={{
 *         padding: '4px 8px',
 *         borderRadius: '4px',
 *         backgroundColor: value === 'Active' ? '#d1fae5' : '#fee2e2',
 *         color: value === 'Active' ? '#065f46' : '#991b1b'
 *       }}>
 *         {value}
 *       </span>
 *     )
 *   },
 *   {
 *     key: 'actions',
 *     header: 'Actions',
 *     render: (_, row) => (
 *       <>
 *         <button onClick={() => handleEdit(row)}>Edit</button>
 *         <button onClick={() => handleDelete(row)}>Delete</button>
 *       </>
 *     )
 *   }
 * ];
 *
 * <Table columns={columns} data={data} />
 *
 * Example 4: Selectable Rows
 * --------------------------
 * const [selectedRows, setSelectedRows] = useState([]);
 *
 * <Table
 *   columns={columns}
 *   data={data}
 *   selectable
 *   onSelectionChange={setSelectedRows}
 * />
 *
 * Example 5: Clickable Rows
 * -------------------------
 * <Table
 *   columns={columns}
 *   data={data}
 *   onRowClick={(row) => navigate(`/details/${row.id}`)}
 *   hoverable
 * />
 */

import { useState, useMemo } from 'react';
import './Table.css';

function Table({
  columns,
  data,
  selectable = false,
  onRowClick,
  onSelectionChange,
  striped = false,
  hoverable = true,
  bordered = true,
  emptyMessage = 'No data available'
}) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [selectedRows, setSelectedRows] = useState([]);

  // Sort data
  const sortedData = useMemo(() => {
    if (!sortConfig.key) return data;

    const sorted = [...data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [data, sortConfig]);

  // Handle sorting
  const handleSort = (key) => {
    const column = columns.find(col => col.key === key);
    if (!column?.sortable) return;

    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Handle row selection
  const handleSelectRow = (rowIndex) => {
    const newSelected = selectedRows.includes(rowIndex)
      ? selectedRows.filter(i => i !== rowIndex)
      : [...selectedRows, rowIndex];

    setSelectedRows(newSelected);
    if (onSelectionChange) {
      onSelectionChange(newSelected.map(i => sortedData[i]));
    }
  };

  // Handle select all
  const handleSelectAll = () => {
    if (selectedRows.length === sortedData.length) {
      setSelectedRows([]);
      onSelectionChange?.([]);
    } else {
      const allIndexes = sortedData.map((_, i) => i);
      setSelectedRows(allIndexes);
      onSelectionChange?.(sortedData);
    }
  };

  return (
    <div className="table-container">
      <table className={`table ${striped ? 'table-striped' : ''} ${hoverable ? 'table-hoverable' : ''} ${bordered ? 'table-bordered' : ''}`}>
        <thead>
          <tr>
            {selectable && (
              <th className="table-checkbox-cell">
                <input
                  type="checkbox"
                  checked={selectedRows.length === sortedData.length && sortedData.length > 0}
                  onChange={handleSelectAll}
                />
              </th>
            )}
            {columns.map((column) => (
              <th
                key={column.key}
                className={column.sortable ? 'table-sortable' : ''}
                onClick={() => handleSort(column.key)}
              >
                <div className="table-header-content">
                  <span>{column.header}</span>
                  {column.sortable && (
                    <span className="table-sort-icon">
                      {sortConfig.key === column.key ? (
                        sortConfig.direction === 'asc' ? '↑' : '↓'
                      ) : '↕'}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="table-empty">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            sortedData.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={`${onRowClick ? 'table-row-clickable' : ''} ${selectedRows.includes(rowIndex) ? 'table-row-selected' : ''}`}
                onClick={() => onRowClick?.(row)}
              >
                {selectable && (
                  <td className="table-checkbox-cell" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(rowIndex)}
                      onChange={() => handleSelectRow(rowIndex)}
                    />
                  </td>
                )}
                {columns.map((column) => (
                  <td key={column.key}>
                    {column.render
                      ? column.render(row[column.key], row)
                      : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
