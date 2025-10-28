import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import NotesDashboard from '@/pages/NotesDashboard';
import PrivateRoute from '@/components/PrivateRoute';

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      
      <Route element={<PrivateRoute />}>
        <Route path="/dashboard" element={<NotesDashboard />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Route>
      

      <Route path="*" element={
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
          <h1 className="text-6xl font-bold text-gray-800">404</h1>
          <p className="text-xl text-gray-600 mt-2">Page Not Found</p>
          <button 
            onClick={() => window.location.href = '/'}
            className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Go Home
          </button>
        </div>
      } />
    </Routes>
  );
};

export default AppRoutes;