import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import MainPage from '../pages/MainPage';
import UserPage from '../pages/UserPage';
import RegisterPage from '../pages/RegisterPage';
import '../styles/Hub.css';

function Hub() {
  return (

    
    <Routes>
      
      <Route path="/" element={<LoginPage />} />
      
      <Route path="/HomePage" element={<HomePage />} />

      <Route path="/MainPage" element={<MainPage/>} />

      <Route path="/RegisterPage" element={<RegisterPage/>} />

      <Route path="/UserPage" element={<UserPage/>} />

    </Routes>
  
   
  );
}

export default Hub;