import './BudgetApp.css';
import BudgetGraph from '../../parts/budget-graph/BudgetGraph';
import { useState } from 'react';

function BudgetApp() {
  // --- STATE DECLARATIONS ---
  const [expense, setExpense] = useState("");
  const [price, setPrice] = useState("");
  const [budget, setBudget] = useState(0);
  const [rows, setRows] = useState([]);
  const [inputBudget, setInputBudget] = useState("");
  
  // Category States
  const [categories, setCategories] = useState(['Housing', 'Food', 'Transport', 'Utilities', 'Entertainment', 'Others']);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [newCategory, setNewCategory] = useState("");
  
  // Edit State
  const [editingId, setEditingId] = useState(null);

  // --- CALCULATIONS ---
  const totalExpense = rows.reduce((total, row) => total + row.price, 0);
  const remainingBudget = budget - totalExpense;

  const formatCurrency = (amount) => {
    return amount.toLocaleString('en-US', { style: 'currency', currency: 'PHP' });
  };

  // Aggregate data for the graph based on Categories
  const graphData = categories.map(cat => {
    const total = rows.filter(r => r.category === cat).reduce((sum, r) => sum + r.price, 0);
    return { id: cat, price: total, expense: cat };
  }).filter(item => item.price > 0);

  // --- HANDLERS ---
  const newInputBudget = () => {
    const val = parseFloat(inputBudget);
    if (isNaN(val) || val <= 0) {
      alert("Invalid amount");
    } else {
      setBudget(val);
      setInputBudget('');
    }
  };

  const addExpense = () => {
    const newPrice = parseFloat(price);
      
    if (!selectedCategory) {
      alert("Please select a category");
      return;
    }
    if (!expense.trim()) {
      alert("Please enter a description");
      return;
    }
    if (isNaN(newPrice) || newPrice <= 0) {
      alert("Invalid amount");
      return;
    }

    if (editingId !== null) {
      const updatedRows = rows.map(row =>
        row.id === editingId 
          ? { ...row, category: selectedCategory, expense: expense, price: newPrice } 
          : row
      );
      setRows(updatedRows);
      cancelEdit();
    } else {
      const newExpense = {
        id: Date.now(),
        category: selectedCategory,
        expense: expense,
        price: newPrice,
      };
      setRows([...rows, newExpense]);
      setExpense('');
      setPrice('');
    }
  };

  const handleEditRow = (row) => {
  setEditingId(row.id);
  setSelectedCategory(row.category);
  setExpense(row.expense);
  setPrice(row.price.toString());
  };

  const cancelEdit = () => {
    setEditingId(null);
    setExpense('');
    setPrice('');
  };

  const handleDeleteRow = (rowId) => {
    setRows(rows.filter((row) => row.id !== rowId));
  if (editingId === rowId) {
      cancelEdit();
    }
  };

  // --- RENDER ---
  return (
    <div className="budget-app">
      {/* Summary Cards with Icons */}
      <div className="summary-cards">
        <div className="card budget-card">
          <div className="card-icon blue">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="5" width="20" height="14" rx="2"/>
              <line x1="2" y1="10" x2="22" y2="10"/>
            </svg>
          </div>
          <div className="card-content">
            <span className="card-label">Total Budget</span>
            <h3 className="card-value">{formatCurrency(budget)}</h3>
          </div>
          <div className="card-action">
            <input 
              type="number" 
              placeholder="New Budget" 
              value={inputBudget}
              onChange={(e) => setInputBudget(e.target.value)}
            />
            <button onClick={newInputBudget}>Set</button>
          </div>
        </div>

        <div className="card expense-card">
          <div className="card-icon orange">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
          </div>
          <div className="card-content">
            <span className="card-label">Total Expenses</span>
            <h3 className="card-value">{formatCurrency(totalExpense)}</h3>
          </div>
        </div>

        <div className={`card remaining-card ${remainingBudget < 0 ? 'negative' : ''}`}>
          <div className={`card-icon ${remainingBudget < 0 ? 'red' : 'green'}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div className="card-content">
            <span className="card-label">Remaining Budget</span>
            <h3 className="card-value">{formatCurrency(remainingBudget)}</h3>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="main-grid">
        {/* Left Column */}
        <div className="left-column">
            
          {/* Add/Edit Expense Form */}
          <div className="card add-expense-card">
            <h2>{editingId ? "Update Expense" : "Add New Expense"}</h2>
            
            {/* Category Selection, Description, & Amount */}
            <div className="form-row">
              <div className="form-group">
                <label className="input-label">Category</label>
                <select 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="form-input"
                >
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="input-label">Description</label>
                <input
                  type="text"
                  placeholder="e.g. Monthly Rent"
                  value={expense}
                  onChange={(e) => setExpense(e.target.value)}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label className="input-label">Amount</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="form-input"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="form-actions">
              {editingId && (
                <button className="btn-cancel" onClick={cancelEdit}>Cancel</button>
              )}
              <button className="btn-add" onClick={addExpense}>
                {editingId ? "Update Expense" : "Add Expense"}
              </button>
            </div>
          </div>

          {/* Expense Table */}
          <div className="card table-card">
            <h2>Expense History</h2>
            <div className="table-container">
              <table className="expense-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id} className={editingId === row.id ? 'editing-row' : ''}>
                      <td>{row.category}</td>
                      <td>{row.expense}</td>
                      <td>{formatCurrency(row.price)}</td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            className="btn-edit"
                            onClick={() => handleEditRow(row)}
                            title="Edit"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                          </button>
                          <button 
                            className="btn-delete"
                            onClick={() => handleDeleteRow(row.id)}
                            title="Delete"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6"/>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {rows.length === 0 && (
                <div className="empty-state">No expenses added yet</div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Graph */}
        <div className="right-column">
          <div className="card graph-card">
            <h2>Expense Distribution by Category</h2>
            <div className="graph-container">
              <BudgetGraph rows={graphData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BudgetApp;
