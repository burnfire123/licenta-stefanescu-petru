import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import PartyService from './services/PartyService';
import PoliticianService from './services/PoliticianService';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
const API_URL = "http://localhost:8080";
root.render(
  <React.StrictMode>
    <App partyService={new PartyService(API_URL)} politicianService={new PoliticianService(API_URL)}/>
  </React.StrictMode>
);