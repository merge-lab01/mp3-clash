import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login/index.tsx'; 

import Home from './pages/Login/index.tsx';


function App() {
  return (
    <BrowserRouter>
      {/* O componente Routes gerencia qual rota será exibida */}
      <Routes>
        
        {/* ROTA PADRÃO (Geralmente a barra /) */}
        <Route path="/" element={<Home />} />
        
        {/* SUA NOVA ROTA DE LOGIN */}
        <Route path="/login" element={<Login />} />
        
        {/* Aqui é onde você adicionará todas as outras rotas do projeto */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;