
import React from 'react';
import './Login.css';

import loginImage from '../../assets/images/login-page-assets/philippine-pesos.webp';
import azureLogo from '../../assets/images/white-logo-azure-bank.svg'

function LogIn() {
  return (
    <div className="azure-login-page"> 
    
    <div className="container">
        <div className="left-side">
   
                
            <img className="login-image" src={loginImage} alt="https://www.pexels.com/photo/a-close-up-shot-of-philippines-peso-coins-5536077/" />
     
        </div>
        <div className="right-side">


            <div className="login-box">
                <img className="logo" src={azureLogo} alt="azure logo" />


                
                <form>
                    <input type="text" placeholder="Username" />
                    <input type="password" placeholder="Password" />
                    <button type="button" className="login-button">Log In</button>
                    <div className="divider"></div> 
                </form>
                


                <div className="info">
                    <p>Deposits are insured by PDIC up to Php 500,000 per depositor.</p>
                    <p>For inquiries and comments, please send us a message or call our 24-hour Azure Bank Contact Center at (02) 123-4567.</p>
                    <p>Azure Bank is a proud member of BancNet. Azure Bank is regulated by the Bangko Sentral ng Pilipinas. <a href="https://www.bsp.gov.ph">https://www.bsp.gov.ph</a></p>
                </div>

                <p className="not-member-p">Not a member? <a href="">Register now</a>
                </p>
            </div>
        </div>
    </div>
     </div>


  )
}

export default LogIn