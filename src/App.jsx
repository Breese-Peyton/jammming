import { useState } from 'react';
import PublicShell from './components/public/PublicShell.jsx';
import PrivateShell from './components/private/PrivateShell.jsx';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLoggedIn = () => {
    setIsAuthenticated(true);
  };

  const handleLoggedOut = () => {
    setIsAuthenticated(false);
  };


 
  return (
    <>
      isAuthenticated ? (
        <PublicShell onLogin={handleLoggedIn} />
      ) : (
        <PrivateShell onLogout={handleLoggedOut} />
      )
    </>
  );
}

export default App;
