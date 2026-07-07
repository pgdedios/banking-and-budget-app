import './App.css';
import Header from './components/Header/Header';
import LogIn from './components/LogIn/LogIn';
import { useState } from 'react'; 


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');

  const handleLogin = (user) => {
    setUsername(user);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUsername('');
    setIsLoggedIn(false);
  };
  
  return (
    <div className="App">
      {isLoggedIn ? (
        <Header onLogout={handleLogout} username={username} />
      ) : (
        <LogIn onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
