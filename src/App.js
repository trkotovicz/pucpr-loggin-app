import { Routes, Route } from 'react-router-dom';
import LoginWrapper from './components/Login/LoginWrapper';
import Cadastro from './components/Cadastro/Cadastro';
import Home from './components/Home/Home';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginWrapper />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/home" element={<Home />} />
    </Routes>
  );
}

export default App;