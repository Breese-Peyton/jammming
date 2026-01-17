import { useState } from 'react';
import PublicShell from './components/PublicShell/PublicShell.jsx';
import PrivateShell from './components/PrivateShell/PrivateShell.jsx';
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
      {isAuthenticated ? (
        <PrivateShell onLogout={handleLoggedOut} />
      ) : (
        <PublicShell onLogin={handleLoggedIn} />
      )}
    </>
  );
}

export default App;
