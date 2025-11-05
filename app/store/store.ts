import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface TableRow {
  id: string;
  name: string;
  email: string;
  age: number;
  role: string;
  department?: string;
  location?: string;
}

export interface Column {
  id: string;
  label: string;
  visible: boolean;
  sortable: boolean;
}

interface TableState {
  data: TableRow[];
  columns: Column[];
  searchTerm: string;
  sortConfig: { key: string; direction: 'asc' | 'desc' } | null;
  currentPage: number;
  rowsPerPage: number;
  editingRowId: string | null;
}

const initialColumns: Column[] = [
  { id: 'name', label: 'Name', visible: true, sortable: true },
  { id: 'email', label: 'Email', visible: true, sortable: true },
  { id: 'age', label: 'Age', visible: true, sortable: true },
  { id: 'role', label: 'Role', visible: true, sortable: true },
  { id: 'department', label: 'Department', visible: false, sortable: true },
  { id: 'location', label: 'Location', visible: false, sortable: true },
];

const initialData: TableRow[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', age: 28, role: 'Developer' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', age: 32, role: 'Designer' },
  { id: '3', name: 'Mike Johnson', email: 'mike@example.com', age: 45, role: 'Manager' },
  { id: '4', name: 'Sarah Wilson', email: 'sarah@example.com', age: 29, role: 'Developer' },
  { id: '5', name: 'Tom Brown', email: 'tom@example.com', age: 35, role: 'Designer' },
  { id: '6', name: 'Emily Davis', email: 'emily@example.com', age: 26, role: 'Developer' },
  { id: '7', name: 'Robert Wilson', email: 'robert@example.com', age: 41, role: 'Manager' },
  { id: '8', name: 'Lisa Anderson', email: 'lisa@example.com', age: 33, role: 'Designer' },
  { id: '9', name: 'Michael Taylor', email: 'michael@example.com', age: 29, role: 'Developer' },
  { id: '10', name: 'Jennifer Lee', email: 'jennifer@example.com', age: 38, role: 'Manager' },
];

const loadState = (): TableState => {
  if (typeof window === 'undefined') {
    return {
      data: initialData,
      columns: initialColumns,
      searchTerm: '',
      sortConfig: null,
      currentPage: 0,
      rowsPerPage: 10,
      editingRowId: null,
    };
  }

  const savedColumns = localStorage.getItem('tableColumns');
  return {
    data: initialData,
    columns: savedColumns ? JSON.parse(savedColumns) : initialColumns,
    searchTerm: '',
    sortConfig: null,
    currentPage: 0,
    rowsPerPage: 10,
    editingRowId: null,
  };
};

const tableSlice = createSlice({
  name: 'table',
  initialState: loadState(),
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      state.currentPage = 0;
    },
    setSortConfig: (state, action: PayloadAction<{ key: string; direction: 'asc' | 'desc' }>) => {
      state.sortConfig = action.payload;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    setRowsPerPage: (state, action: PayloadAction<number>) => {
      state.rowsPerPage = action.payload;
      state.currentPage = 0;
    },
    updateColumns: (state, action: PayloadAction<Column[]>) => {
      state.columns = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('tableColumns', JSON.stringify(action.payload));
      }
    },
    addColumn: (state, action: PayloadAction<Column>) => {
      state.columns.push(action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('tableColumns', JSON.stringify(state.columns));
      }
    },
    updateRow: (state, action: PayloadAction<{ id: string; updates: Partial<TableRow> }>) => {
      const index = state.data.findIndex(row => row.id === action.payload.id);
      if (index !== -1) {
        state.data[index] = { ...state.data[index], ...action.payload.updates };
      }
    },
    deleteRow: (state, action: PayloadAction<string>) => {
      state.data = state.data.filter(row => row.id !== action.payload);
    },
    setEditingRow: (state, action: PayloadAction<string | null>) => {
      state.editingRowId = action.payload;
    },
    importData: (state, action: PayloadAction<TableRow[]>) => {
      state.data = action.payload;
    },
    addNewRow: (state) => {
      const newRow: TableRow = {
        id: (state.data.length + 1).toString(),
        name: '',
        email: '',
        age: 0,
        role: '',
        department: '',
        location: '',
      };
      state.data.unshift(newRow);
      state.editingRowId = newRow.id;
    },
  },
});

export const {
  setSearchTerm,
  setSortConfig,
  setCurrentPage,
  setRowsPerPage,
  updateColumns,
  addColumn,
  updateRow,
  deleteRow,
  setEditingRow,
  importData,
  addNewRow,
} = tableSlice.actions;

export const store = configureStore({
  reducer: {
    table: tableSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;