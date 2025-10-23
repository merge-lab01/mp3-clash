// Arquivo playground

import React, { useState } from 'react'; 
import Button from '../../Components/Button/Button'; 
import Card from '../../Components/Card/Card'; 
import Input from '../../Components/Input/Input'; 

const LoginPlayground = () => {
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [hasError, setHasError] = useState(false); 

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Dados submetidos:', { email, password });
    
    if (email === '') {
      setHasError(true);
      alert('Preencha o e-mail para simular o erro!');
    } else {
      setHasError(false);
      alert('Login efetuado com sucesso (apenas teste)!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      {/* --- 1. TESTE DO CARD (Moldura Principal) --- */}
      <Card elevation="high" className="w-full max-w-md"> 
        
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          MP3 Clash Login
        </h2>

        <form onSubmit={handleSubmit}>
          
          {/* --- 2. TESTE DO INPUT (E-mail) --- */}
          <Input 
            label="E-mail"
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            // Simula a exibição de erro
            error={hasError && email === '' ? 'O e-mail é obrigatório!' : undefined}
          />
          
          {/* --- 3. TESTE DO INPUT (Senha) --- */}
          <Input 
            label="Senha"
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          {/* --- 4. TESTE DO BUTTON (Envio) --- */}
          <Button 
            variant="primary" 
            size="large" 
            // Aqui fazemos o botão ocupar a largura total
            className="w-full mt-6"
            // Não precisa de onClick aqui, pois o evento é capturado pelo <form onSubmit>
          >
            ENTRAR NO DUELO
          </Button>

        </form>
        
        <div className="mt-4 text-center">
            <Button variant="secondary" size="small" onClick={() => alert('Abrir modal de recuperação...')}>
                Esqueci minha Senha
            </Button>
        </div>
      </Card>
    </div>
  );
};

export default LoginPlayground;