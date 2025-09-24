import { useState } from 'react';
function Login({ onLoginSuccess, onNavigateToRegister }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    async function handleSubmit(event) {
      event.preventDefault();

  try {
    const response = await fetch('http://localhost:3000/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    console.log('Resposta do servidor:', data);

    if (response.ok) {
      onLoginSuccess();
    } else {
      alert(`Falha no login: ${data.message}`);
    }

  } catch (error) {
    console.error('Erro ao conectar com o servidor:', error);
    alert('Não foi possível conectar ao servidor.');
  }
}

  return (
    <div className="form-container">
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <input
          className="input-field"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="input-field"
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">Entrar</button>
      </form>
      <p className="navigation-link">
        Não possui Login?
        <button onClick={onNavigateToRegister}>Registre-se</button>
      </p>
    </div>

  )
}
export default Login;