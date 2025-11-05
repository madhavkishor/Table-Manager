'use client';
import { useState } from 'react';
import {
  TableRow as MuiTableRow,
  TableCell,
  TextField,
  IconButton,
  Menu,
  MenuItem,
  Button,
} from '@mui/material';
import { MoreVert, Edit, Delete } from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import { TableRow as TableRowType } from '@/app/store/store';
import { updateRow, deleteRow, setEditingRow } from '@/app/store/store';

interface TableRowProps {
  row: TableRowType;
  visibleColumns: any[];
  isEditing: boolean;
}

export default function TableRow({ row, visibleColumns, isEditing }: TableRowProps) {
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [editData, setEditData] = useState<TableRowType>(row);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleEdit = () => {
    dispatch(setEditingRow(row.id));
    setEditData(row);
    handleMenuClose();
  };

  const handleSave = () => {
    // Basic validation
    if (!editData.name.trim() || !editData.email.trim()) {
      alert('Name and Email are required fields');
      return;
    }

    if (editData.age < 0 || editData.age > 150) {
      alert('Please enter a valid age (0-150)');
      return;
    }

    dispatch(updateRow({ id: row.id, updates: editData }));
    dispatch(setEditingRow(null));
  };

  const handleCancel = () => {
    dispatch(setEditingRow(null));
    setEditData(row);
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this row?')) {
      dispatch(deleteRow(row.id));
    }
    handleMenuClose();
  };

  const handleEditChange = (field: keyof TableRowType, value: any) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <MuiTableRow hover>
        {visibleColumns.map(column => (
          <TableCell key={column.id}>
            {isEditing ? (
              <TextField
                size="small"
                value={editData[column.id as keyof TableRowType] || ''}
                onChange={(e) => handleEditChange(column.id as keyof TableRowType, e.target.value)}
                type={column.id === 'age' ? 'number' : 'text'}
                fullWidth
                required={column.id === 'name' || column.id === 'email'}
              />
            ) : (
              row[column.id as keyof TableRowType] || '-'
            )}
          </TableCell>
        ))}

        <TableCell>
          {isEditing ? (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Button size="small" variant="contained" onClick={handleSave}>
                Save
              </Button>
              <Button size="small" variant="outlined" onClick={handleCancel}>
                Cancel
              </Button>
            </div>
          ) : (
            <IconButton size="small" onClick={handleMenuOpen}>
              <MoreVert />
            </IconButton>
          )}
        </TableCell>
      </MuiTableRow>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleEdit}>
          <Edit sx={{ mr: 1 }} /> Edit
        </MenuItem>
        <MenuItem onClick={handleDelete}>
          <Delete sx={{ mr: 1 }} /> Delete
        </MenuItem>
      </Menu>
    </>
  );
}