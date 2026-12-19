import React from 'react';
import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import HowItWorks from './pages/HowItWorks.jsx';

export default function App() {
  const location = useLocation();
  useEffect(() => {
    const titles = {
      '/': 'Saathi | Your health and papers, in one calm place',
      '/about': 'About | Saathi',
      '/how-it-works': 'How It Works | Saathi',
      '/contact': 'Contact | Saathi',
      '/login': 'Log In | Saathi',
      '/signup': 'Sign Up | Saathi',
    };
    document.title = titles[location.pathname] || 'Saathi';
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/how-it-works" element={<HowItWorks/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/signup" element={<Signup/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>;
}
