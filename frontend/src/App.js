import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotesPageComponent from './pages/NotesPageComponent';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/notes"
            element={
              <PrivateRoute>
                <NotesPageComponent />
              </PrivateRoute>
            }
          />
          <Route path="/" element={<Navigate to="/notes" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
