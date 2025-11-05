import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/app/store/store';
import { TableRow } from '@/app/store/store';
import Papa from 'papaparse';
import { saveAs } from 'file-saver';

export const useTableActions = () => {
  const dispatch = useDispatch();
  const { data, columns, searchTerm, sortConfig, currentPage, rowsPerPage } = useSelector(
    (state: RootState) => state.table
  );

  const visibleColumns = columns.filter(col => col.visible);

  const filteredAndSortedData = useCallback(() => {
    let filtered = data.filter(row =>
      Object.values(row).some(value =>
        value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );

    if (sortConfig) {
      filtered.sort((a, b) => {
        const aValue = a[sortConfig.key as keyof TableRow];
        const bValue = b[sortConfig.key as keyof TableRow];
        
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [data, searchTerm, sortConfig]);

  const paginatedData = filteredAndSortedData().slice(
    currentPage * rowsPerPage,
    (currentPage + 1) * rowsPerPage
  );

  const totalDataCount = filteredAndSortedData().length;

  const exportToCSV = () => {
    const exportData = filteredAndSortedData().map(row => {
      const exportRow: any = {};
      visibleColumns.forEach(col => {
        exportRow[col.label] = row[col.id as keyof TableRow] || '';
      });
      return exportRow;
    });

    const csv = Papa.unparse(exportData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'table-data.csv');
  };

  const importFromCSV = (file: File) => {
    return new Promise((resolve, reject) => {
      Papa.parse(file, {
        complete: (results) => {
          try {
            if (!results.data || results.data.length === 0) {
              reject(new Error('CSV file is empty'));
              return;
            }

            const headers = results.data[0] as string[];
            const importedData: TableRow[] = results.data
              .slice(1) // Skip header row
              .filter((row: any) => row && row.length > 0 && row.some((cell: any) => cell && cell.toString().trim() !== ''))
              .map((row: any, index) => {
                const rowData: any = {
                  id: (Date.now() + index).toString(), // Generate unique ID
                };
                
                // Map CSV columns to our data structure
                headers.forEach((header, colIndex) => {
                  if (colIndex < row.length) {
                    const key = header.toLowerCase().replace(/\s+/g, '_');
                    const value = row[colIndex];
                    
                    if (key === 'age') {
                      rowData[key] = parseInt(value) || 0;
                    } else if (key === 'id') {
                      // Keep our generated ID, don't overwrite with CSV ID
                    } else {
                      rowData[key] = value?.toString().trim() || '';
                    }
                  }
                });
                
                // Ensure required fields have default values
                if (!rowData.name) rowData.name = '';
                if (!rowData.email) rowData.email = '';
                if (!rowData.role) rowData.role = '';
                if (!rowData.age) rowData.age = 0;
                
                return rowData as TableRow;
              });
            
            // Replace existing data with imported data
            dispatch({ type: 'table/importData', payload: importedData });
            resolve(importedData);
          } catch (error) {
            reject(new Error('Invalid CSV format'));
          }
        },
        error: (error) => {
          reject(new Error('Error parsing CSV file: ' + error.message));
        },
        header: false,
        skipEmptyLines: true,
      });
    });
  };

  return {
    visibleColumns,
    paginatedData,
    filteredData: filteredAndSortedData(),
    totalDataCount,
    exportToCSV,
    importFromCSV,
  };
};