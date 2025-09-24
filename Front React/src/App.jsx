import Login from './Login'
import Register from './Register';
import { useState } from 'react';
import './App.css';
function App() {
  const [view, setView] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function handleLogin() {
    setIsLoggedIn(true);
    setView('home');
  }
  
return(
<div className="app-container">
      {view === 'home' && (
        <div className="welcome-container">
          {isLoggedIn ? (
            <div>
              <h1>Bem-vindo de volta!</h1>
              <button className="btn btn-primary" onClick={() => setIsLoggedIn(false)}>Logout</button>
            </div>
          ) : (
            <div>
              <h1>Sistema de Login</h1>
              <button className="btn btn-primary" onClick={() => setView('login')}>Ir para Login</button>
              <button className="btn btn-primary" onClick={() => setView('register')}>Ir para Cadastro</button>
            </div>
          )}
        </div>
      )}

      {view === 'login' && (
        <Login 
          onLoginSuccess={handleLogin} 
          onNavigateToRegister={() => setView('register')} 
        />
      )}

      {view === 'register' && (
        <Register 
          onNavigateToLogin={() => setView('login')} 
        />
      )}
      
    </div>
  );
  }

export default App;
