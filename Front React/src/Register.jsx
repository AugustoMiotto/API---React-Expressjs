import { useState } from "react";

function Register({onNavigateToLogin}) {
    const [isRegistered, setIsRegistered] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        try {
            const response = await fetch('http://localhost:3000/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });
            const data = await response.json();
            console.log('Resposta do servidor:', data);
            if (response.ok) {
                alert('Register already with success!');
                setIsRegistered(true);
            }
            else {
                alert(`Register fail: ${data.message}`);
            }
        }
        catch (error) {
            console.error('Erro ao conectar com o servidor:', error);
            alert('Don\'t connect to server.');
        }
    }
    return (
    <div className="form-container">
      <h1>Crie sua Conta</h1>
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
        <button type="submit" className="btn btn-primary">Registrar</button>
      </form>
      <p className="navigation-link">
        Já possui uma conta?
        <button onClick={onNavigateToLogin}>Faça Login</button>
      </p>
    </div>
    );

}

export default Register;
    