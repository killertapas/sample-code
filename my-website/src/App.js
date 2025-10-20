import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import HomeDashboard from './components/homepage/HomeDashboard';
import StudentLogin from './components/StudentLogin';
import StudentSignup from './components/StudentSignup';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<StudentLogin />} />
          <Route path="/signup" element={<StudentSignup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/learner" element={<HomeDashboard />} />
          {/* Add more routes here later */}
          <Route path="/forgot-password" element={<HomePage />} /> {/* Temporary */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;