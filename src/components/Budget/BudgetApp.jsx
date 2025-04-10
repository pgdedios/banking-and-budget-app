import './BudgetApp.css'
import { useState } from 'react';




function BudgetApp() {
    return (
      <div className='BudgetApp'>
        <div className='user-select'>
          <select>
            <option value="" disabled selected>Choose User</option>
            <option value="0.1">AAAAAAA</option>
            <option value="0.15">BBBBBBBB</option>
            <option value="0.2">CCCCCCC</option>
            <option value="0.3">DDDDDDD</option>
          </select>
        </div>
        <div className='account-details'>
          Account Details
        </div>
        <div className='budget'>
          Budget
        </div>
        <div className='add-expense'>
          Add Expense
        </div>
        <div className='expense-table'>
          Expense Table
        </div>
        <div className='graph'>
          Graph
        </div>
      </div>
    )
}

export default BudgetApp