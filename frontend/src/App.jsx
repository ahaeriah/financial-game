import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import StagePage from  './pages/StagePage';
import QuizPage from  './pages/QuizPage';
import GamePage from './pages/GamePage';
import BadgesPage from './pages/BadgesPage';


function App() {
  // بررسی اینکه کاربر قبلاً وارد شده یا نه
  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
		<Route path="/game/:id" element={isAuthenticated ? <GamePage /> : <Navigate to="/login" />} />
		<Route path="/badges" element={isAuthenticated ? <BadgesPage /> : <Navigate to="/login" />} />
        <Route path="/register" element={<Register />} />
		<Route
			path="/stage/:id" 
			element={isAuthenticated ? <StagePage /> : <Navigate to="/login" />} />
        <Route 
          path="/dashboard" 
          element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} 
        />
        <Route path="/" element={<Navigate to="/dashboard" />} />
		 <Route 
			path="/quiz/:id"
			element={isAuthenticated ? <QuizPage /> : <Navigate to="/login" />} />
      </Routes>
	 
    </BrowserRouter>
  );
}

export default App;