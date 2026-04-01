import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { LandingPage } from './pages/LandingPage';
import { RegisterPage } from './pages/RegisterPage';
import { Profesor } from './pages/Profesor';
import { ClasesPage } from './pages/ClasesPage';

function App() {
  return (
      <Routes>
        <Route path='/Homepage' element={<HomePage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/' element={<LandingPage />} />
        <Route path='/register' element={<RegisterPage />}/>
        <Route path='/profesor/:id' element={<Profesor />} />
        <Route path='/clases/:id' element={<ClasesPage/>} />
      </Routes>
  );
}

export default App;