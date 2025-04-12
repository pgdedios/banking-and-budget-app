import React, { useState } from 'react';
import "./BankApp.css";
import BankUserTable from "../../parts/bank-user-table/BankUserTable";
import BankDropdown from '../../parts/bank-dropdown-table/BankDropdownTable';
import BankTransactionTable from '../../parts/bank-transaction-table/BankTransactionTable'
import Header from '../Header/Header';

import Send from '../../assets/images/bank-app-assets/send.svg';
import Withdraw from '../../assets/images/bank-app-assets/withdraw.svg';
import Deposit from '../../assets/images/bank-app-assets/deposit.svg';

function BankApp() {
  const [selectedUserBalance, setSelectedUserBalance] = useState(null);

  const handleUserSelected = (user) => {
    setSelectedUserBalance(user ? user.balance : null);
  };

  const now = new Date();
  const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  const timeOptions = { hour: 'numeric', minute: 'numeric', hour12: true };
  const formattedDate = now.toLocaleDateString(undefined, dateOptions);
  const formattedTime = now.toLocaleTimeString(undefined, timeOptions);

  return (
    <div className="bank-app-container">
      <Header />
      <div className="container">
        <div className="box box-1">
          <h3 className="user-title">USER</h3>
          <BankUserTable />
        </div>

        <div className="box box-2">
          <BankDropdown onUserSelect={handleUserSelected} />
        </div>

        <div className="box box-3">
          <p>Your Total Balance</p>
          <h4>
            {selectedUserBalance !== null
              ? `₱${selectedUserBalance.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}`
              : 'Select a user to see their balance'}
          </h4>
          <p> {formattedDate} • {formattedTime}</p>
          <div className="balance-buttons">
            <div className="withdraw-button">
              <button>
                <img src={Withdraw} alt="withdraw" />
                <p>Withdraw</p>
              </button>
            </div>
            <div className="deposit-button">
              <button>
                <img src={Deposit} alt="deposit" />
                <p>Deposit</p>
              </button>
            </div>
            <div className="send-button">
              <button>
                <img src={Send} alt="send" />
                <p>Send</p>
              </button>
            </div>
          </div>
        </div>

        <div className="box box-4">
          <h3>TRANSACTION HISTORY</h3>
          < BankTransactionTable/>
        </div>
      </div>
    </div>
  );
}

export default BankApp;