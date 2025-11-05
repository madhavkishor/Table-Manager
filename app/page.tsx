'use client';
import { useState } from 'react';
import { Container, Typography, Box } from '@mui/material';
import DataTable from '@/components/DataTable/DataTable';
import TableToolbar from '@/components/DataTable/TableToolbar';
import ColumnManager from '@/components/DataTable/ColumnManager';

export default function Home() {
  const [columnManagerOpen, setColumnManagerOpen] = useState(false);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Dynamic Data Table Manager
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your data with sorting, searching, pagination, and dynamic columns
        </Typography>
      </Box>

      <TableToolbar onColumnManagerOpen={() => setColumnManagerOpen(true)} />
      <DataTable />

      <ColumnManager
        open={columnManagerOpen}
        onClose={() => setColumnManagerOpen(false)}
      />
    </Container>
  );
}