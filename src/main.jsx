import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import '@fontsource-variable/inter';
import theme from './config/theme.json';

// Apply theme before first render so there's no colour flash.
Object.entries(theme).forEach(([k, v]) => document.documentElement.style.setProperty(`--${k}`, v));
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
