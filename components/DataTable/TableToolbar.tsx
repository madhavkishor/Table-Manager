'use client';
import { useState } from 'react';
import {
  Toolbar,
  TextField,
  Button,
  Box,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
} from '@mui/material';
import {
  Search,
  FileUpload,
  Download,
  Settings,
  Add,
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/app/store/store';
import { setSearchTerm, addNewRow } from '@/app/store/store';
import { useTableActions } from '@/hooks/useTableActions';

interface TableToolbarProps {
  onColumnManagerOpen: () => void;
}

export default function TableToolbar({ onColumnManagerOpen }: TableToolbarProps) {
  const dispatch = useDispatch();
  const { searchTerm } = useSelector((state: RootState) => state.table);
  const { exportToCSV, importFromCSV } = useTableActions();
  const [importKey, setImportKey] = useState(0);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success'
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== 'text/csv' && !file.name.endsWith('.csv')) {
        setSnackbar({
          open: true,
          message: 'Please upload a valid CSV file',
          severity: 'error'
        });
        return;
      }

      importFromCSV(file)
        .then(() => {
          setSnackbar({
            open: true,
            message: 'Data imported successfully!',
            severity: 'success'
          });
        })
        .catch((error) => {
          setSnackbar({
            open: true,
            message: error.message || 'Error importing CSV',
            severity: 'error'
          });
        })
        .finally(() => {
          setImportKey(prev => prev + 1);
        });
    }
  };

  const handleAddNew = () => {
    dispatch(addNewRow());
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  return (
    <>
      <Toolbar sx={{ gap: 2, p: 2, flexWrap: 'wrap' }}>
        <TextField
          size="small"
          placeholder="Search all fields..."
          value={searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          InputProps={{
            startAdornment: <Search sx={{ color: 'text.secondary', mr: 1 }} />,
          }}
          sx={{ minWidth: 300 }}
        />

        <Box sx={{ flexGrow: 1 }} />

        <Tooltip title="Add New Row">
          <Button
            startIcon={<Add />}
            onClick={handleAddNew}
            variant="contained"
            color="primary"
          >
            Add New
          </Button>
        </Tooltip>

        <Tooltip title="Import CSV">
          <Button
            component="label"
            startIcon={<FileUpload />}
            variant="outlined"
          >
            Import
            <input
              key={importKey}
              type="file"
              accept=".csv"
              hidden
              onChange={handleFileUpload}
            />
          </Button>
        </Tooltip>

        <Tooltip title="Export CSV">
          <Button
            startIcon={<Download />}
            onClick={exportToCSV}
            variant="outlined"
          >
            Export
          </Button>
        </Tooltip>

        <Tooltip title="Manage Columns">
          <IconButton onClick={onColumnManagerOpen}>
            <Settings />
          </IconButton>
        </Tooltip>
      </Toolbar>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}