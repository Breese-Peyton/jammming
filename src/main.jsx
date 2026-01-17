import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import '../index.css';

const apiKey = '06d58e537fmsha11bcae01c78767p1c687bjsn7272b3df0408';
const apiHost = 'https://spotify81.p.rapidapi.com';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
