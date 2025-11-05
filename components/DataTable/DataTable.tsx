'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow as MuiTableRow,
  TablePagination,
  Paper,
  TableSortLabel,
  Box,
  Typography,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/app/store/store';
import { setSortConfig, setCurrentPage, setRowsPerPage } from '@/app/store/store';
import { useTableActions } from '@/hooks/useTableActions';
import TableRow from './TableRow';

export default function DataTable() {
  const dispatch = useDispatch();
  const { sortConfig, currentPage, rowsPerPage, editingRowId, searchTerm } = useSelector(
    (state: RootState) => state.table
  );
  const { visibleColumns, paginatedData, filteredData } = useTableActions();

  const handleSort = (columnId: string) => {
    const isAsc = sortConfig?.key === columnId && sortConfig.direction === 'asc';
    dispatch(setSortConfig({ key: columnId, direction: isAsc ? 'desc' : 'asc' }));
  };

  const handleChangePage = (_: unknown, newPage: number) => {
    dispatch(setCurrentPage(newPage));
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setRowsPerPage(parseInt(event.target.value, 10)));
  };

  if (visibleColumns.length === 0) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography color="text.secondary">
          No columns visible. Please manage columns to display data.
        </Typography>
      </Box>
    );
  }

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer sx={{ maxHeight: 'calc(100vh - 300px)' }}>
        <Table stickyHeader size="small">
          <TableHead>
            <MuiTableRow>
              {visibleColumns.map(column => (
                <TableCell 
                  key={column.id} 
                  sortDirection={sortConfig?.key === column.id ? sortConfig.direction : false}
                  sx={{ fontWeight: 'bold', backgroundColor: 'background.paper' }}
                >
                  {column.sortable ? (
                    <TableSortLabel
                      active={sortConfig?.key === column.id}
                      direction={sortConfig?.key === column.id ? sortConfig.direction : 'asc'}
                      onClick={() => handleSort(column.id)}
                    >
                      {column.label}
                    </TableSortLabel>
                  ) : (
                    column.label
                  )}
                </TableCell>
              ))}
              <TableCell sx={{ fontWeight: 'bold', backgroundColor: 'background.paper' }}>
                Actions
              </TableCell>
            </MuiTableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map(row => (
              <TableRow
                key={row.id}
                row={row}
                visibleColumns={visibleColumns}
                isEditing={editingRowId === row.id}
              />
            ))}
            {paginatedData.length === 0 && (
              <MuiTableRow>
                <TableCell colSpan={visibleColumns.length + 1} align="center" sx={{ py: 3 }}>
                  <Typography color="text.secondary">
                    {searchTerm ? 'No matching records found' : 'No data available'}
                  </Typography>
                </TableCell>
              </MuiTableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={filteredData.length}
        rowsPerPage={rowsPerPage}
        page={currentPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{ borderTop: '1px solid', borderColor: 'divider' }}
      />
    </Paper>
  );
}