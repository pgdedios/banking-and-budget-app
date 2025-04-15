import './BudgetApp.css'
import * as React from 'react';
import BudgetDropdown from '../../parts/budget-dropdown-table/BudgetDropdownTable';
import BudgetGraph from '../../parts/budget-graph/BudgetGraph';
import { useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Button, Stack, TextField, Box } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';


function BudgetApp() {

  // DECLARATION
  const [expense, setExpense] = React.useState("");
  const [price, setPrice] = React.useState("");
  const [budget, setBudget] = React.useState(10000);
  const [rows, setRows] = React.useState([{id: 1, expense: 'Rent', price: 5000}]);
  const [count, setCount] = useState(rows.length);
  const [inputBudget, setInputBudget] = useState("");
  const [color4, setColor4] = useState('budget-value');
  const totalExpense = rows.reduce((total, row) => total + row.price, 0);
  

  // BUDGET DROPDOWN
  // function BankDropdown({ onUserSelect }) {
  //   const [selectedUserId, setSelectedUserId] = useState('');
  
  //   const handleChange = (event) => {
  //     const userId = event.target.value;
  //     setSelectedUserId(userId);
  //     const selectedUser = rows.find((user) => user.id === userId);
  //     if (selectedUser && onUserSelect) {
  //       onUserSelect(selectedUser);
  //     }
  //   };
  // }
  // SELECT USER
  const [selectedUserBalance, setSelectedUserBalance] = useState(null);
  
    const handleUserSelected = (user) => {
      setSelectedUserBalance(user ? user.balance : null);
    };
  
  // SET BUDGET
  const newInputBudget = () => {
    if(inputBudget < 0) {
      alert("Invalid amount");
    } else {
      setBudget(inputBudget);
      setInputBudget('');
    }
  };

  // ADD BUDGET ITEM
  const addExpense = () => {
    const newCount = count + 1;
    setCount(newCount);
    const newPrice = Number(price);
    if(newPrice < 0) {
        alert("Invalid amount");
    } else {
        let newExpense = {
          id: newCount,
          expense: expense,
          price: newPrice,
        }
        let newList = [...rows, newExpense];
        setRows(newList);
    }
    setExpense('');
    setPrice('');
  }

  // DELETE BUDGET ITEM
  const handleDeleteRow = (rowId) => {
    const updatedRows = rows.filter((row) => row.id !== rowId);
    setRows(updatedRows);
  };

  // BUDGET PLAN
  const columns = [
    { field: 'id', headerName: 'No.', width: 100, hide: true },
    { field: 'expense', headerName: 'Commodity', width: 250 },
    { field: 'price', headerName: 'Budget Cost', type: 'number', width: 250},
    {
      field: 'actions',
      headerName: 'Actions',
      width: 250,
      renderCell: (row) => (
        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            color="error"
            size="small"
            startIcon={<DeleteIcon />}
            onClick={() => handleDeleteRow(row.id)}
          >
          Delete
          </Button>
        </Stack>
      )
    }
  ];
  
  
  // RETURN
  return (
    <div className='BudgetApp'>
      <div className='user-select'>
        <h2>USER SELECT</h2>
        <BudgetDropdown onUserSelect={handleUserSelected}/>
      </div>
      <div className='account-details'>
        <h2>ACCOUNT DETAILS</h2>
      </div>
      <div className='budget'>
        <div className='budget-input'>
          <p>SET YOUR BUDGET HERE:</p>
          <input 
            type="number" 
            value={inputBudget} 
            onChange={(e) => setInputBudget(e.target.value)} 
          />
          <button onClick={newInputBudget}>✓</button>
          <button onClick={()=>setInputBudget('')}>❌</button>
        </div>
        <div className='set-budget'>
          <p>BUDGET:</p>
          <h3>₱ {budget}</h3>
        </div>
        <div className='total-expense'>
          <p>TOTAL EXPENSE:</p>
          <h3>₱ {rows.reduce((total, row) => total + row.price, 0)}</h3>
        </div>
        <div className='current-budget'>
          <p>REMAINING BUDGET:</p>
          <div className='budget-value'>
            <span>₱ {budget - totalExpense}</span>
          </div>
        </div>
      </div>
      <div className='add-expense'>
        <h2>ADD EXPENSE</h2>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            id="expense"
            label="Commodity or Description"
            type="text"
            fullWidth
            variant="standard"
            value={expense}
            onChange={(e) => setExpense(e.target.value)}
          />
          <TextField
            margin="dense"
            id="price"
            label="Budget Cost"
            type="number"
            fullWidth
            variant="standard"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={addExpense}>Add</Button>
        </DialogActions>    
      </div>
      <div className='expense-table'>
        <h2>EXPENSES</h2>
          <Box sx={{ height: 400, width: '100%' }}>
          <DataGrid
            rows={rows}
            columns={columns}
            rowHeight={40}
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 5,
                },
              },
            }}
            pageSizeOptions={[5]}
            disableRowSelectionOnClick
          />
          </Box>
      </div>
      <div className='graph'>
        <h2>EXPENSE GRAPH</h2>
        <div><BudgetGraph rows={rows}/></div>
      </div>
    </div>
  )
}

export default BudgetApp