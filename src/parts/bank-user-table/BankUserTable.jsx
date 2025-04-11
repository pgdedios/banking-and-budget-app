import './BankUserTable.css';

import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';

const columns = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'name', headerName: 'Name', width: 130 },
  // { field: 'firstName', headerName: 'First name', width: 130 },
  { field: 'email', headerName: 'Email', width: 130 },
  // { field: 'lastName', headerName: 'Last name', width: 130 },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 90,
  },
  {
    field: 'fullName',
    headerName: 'Full name',
    description: 'This column has a value getter and is not sortable.',
    sortable: false,
    width: 160,
    valueGetter: (value, row) => `${row.name || ''} ${row.lastName || ''}`,
  },
];

const rows = [
  { id: 1, lastName: 'Snow', name: 'Jon', balance: 35 },
  { id: 2, lastName: 'Lannister', name: 'Cersei', balance: 42 },
  { id: 3, lastName: 'Lannister', name: 'Jaime', balance: 45 },
  { id: 4, lastName: 'Stark', name: 'Arya', balance: 16 },
  { id: 5, lastName: 'Targaryen', name: 'Daenerys', balance: null },
  { id: 6, lastName: 'Melisandre', name: null, balance: 150 },
  { id: 7, lastName: 'Clifford', name: 'Ferrara', balance: 44 },
  { id: 8, lastName: 'Frances', name: 'Rossini', balance: 36 },
  { id: 9, lastName: 'Roxie', name: 'Harvey', balance: 65 },
];

const paginationModel = { page: 0, pageSize: 5 };

function BankUserTable() {
  return (
    <Paper sx={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{ pagination: { paginationModel } }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
        sx={{ border: 0 }}
      />
    </Paper>
  );
}

export default BankUserTable;