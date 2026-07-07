import './Header.css'
import BankApp from '../Bank/BankApp';
import BudgetApp from '../Budget/BudgetApp';
import LogIn from '../LogIn/LogIn';
import { useState } from 'react';
import logo from '../../assets/images/blue-logo-azure-bank.svg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRightFromBracket, faBuildingColumns, faWallet  } from '@fortawesome/free-solid-svg-icons'



function Header({ onLogout, username }) {
  const [activeView, setActiveView] = useState('bank')

  return (
    <div className="app-container">
      <header className="navigation">
        <div className="left-navigation">
          <img src={logo} alt="Azure Bank Logo" className='azure-logo'/>
          <p className="welcome-user-text">Hi, {username}, Welcome Back!</p>
        </div>
        <div className="right-navigation">
          <button className={`nav-btn ${activeView === 'bank' ? 'active' : ''}`} onClick={() => setActiveView('bank')}>
            <FontAwesomeIcon icon={faBuildingColumns} className="btn-icon" />
            <span className= "nav-desc">Banking App</span>
          </button>
          <button className={`nav-btn ${activeView === 'budget' ? 'active' : ''}`} onClick={() => setActiveView('budget')}>
            <FontAwesomeIcon icon={faWallet} className="btn-icon" />
            <span className= "nav-desc">Budget App</span>
            </button>
          <button className="nav-btn logout-btn" title="Logout" onClick={onLogout}>
            <FontAwesomeIcon icon={faArrowRightFromBracket} />
          </button>
        </div>
      </header>
      
      <main className="main-content">
        {activeView === 'bank' && <BankApp />}
        {activeView === 'budget' && <BudgetApp />}
      </main>
    </div>
  )
}

export default Header