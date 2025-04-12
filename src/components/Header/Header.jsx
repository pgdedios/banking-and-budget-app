import './Header.css'
import { useState } from 'react';
import logo from '../../assets/images/blue-logo-azure-bank.svg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRightFromBracket } from '@fortawesome/free-solid-svg-icons'


function Header() {
  const [showBank, setShowBank] = useState(true);
  const [showBudget, setShowBudget] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const [active, setActive] = useState(null);


  return (
    <div className="body">
      <div className="navigation">
        <div className="left-navigation">
          <img src={logo} alt="Azure Bank Logo" className='azure-logo' style={{width: 200}}/>
          <p>Hi, John Doe, Welcome Back!</p>
        </div>
        <div className="right-navigation">
          <button className="banking-button" onClick={() => {setShowBank(true); setShowBudget(false)}}>Banking App</button>
          <button className="budget-button" onClick={() => {setShowBudget(true); setShowBank(false)}}>Budget App</button>
          <button className="logout-button" onClick={() => {setShowLogout(true); setShowBudget(false); setShowBank(false)}}><FontAwesomeIcon icon={faArrowRightFromBracket} /></button>
        </div>
      </div>
      {/* { showBank &&
        <div>Bank App Test Show</div>
      }
      { showBudget &&
      <div>Budget App Test Show</div>
      }
      { showLogout &&
      <div>Log In Page Test Show</div>
      } */}
    </div>
  )
}

export default Header