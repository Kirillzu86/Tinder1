import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/logInPage/loginPage';
import Register from './components/registerForm';
import MainPage from './components/mainPage/mainPage';
import MapPicker from './components/MapPage/MapPage';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Redirect root to /login */}
          <Route path='/' element={<Navigate to="/login" replace />} />

          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/main' element={<MainPage />} />

          {/* ВАЖНО: передаем onSelect */}
          <Route 
            path='/map' 
            element={
              <MapPicker 
                onSelect={(coords) => {
                  console.log("Выбрано:", coords.lat, coords.lng);
                }} 
              />
            } 
          />

          {/* Catch-all: redirect unknown routes to /login */}
          <Route path='*' element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
