import Accueil from './Accueil';
import Actualite from './Actualite';
import Contact from './Contact';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Header';
import InscriptionForm from './InscriptionForm';
import ConsultationHoraires from './ConsultationHoraires';
import GestionPointsInteret from './GestionPointsInteret';
import CarteItineraire from './CarteItineraire';
import Footer from './Footer';
import NotificationBar from './NotificationBar';
import ListePelerins from './ListePelerins';
import FormulairePelerin from './FormulairePelerin';
// ...existing code...
import React, { useState } from "react";
function App() {
  const [notification, setNotification] = useState("Bienvenue sur le site du Magal ! Consultez les horaires et inscrivez-vous.");

  return (
    <Router>
      <Header />
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)',
        padding: '2em 0',
        boxSizing: 'border-box',
        fontFamily: 'Segoe UI, Arial, sans-serif',
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1em',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}>
          <NotificationBar message={notification} onClose={() => setNotification("")} />
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/actualite" element={<Actualite />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/inscription" element={<><InscriptionForm onInscription={msg => setNotification(msg)} /><FormulairePelerin /><ListePelerins /></>} />
            <Route path="/points-interet" element={<GestionPointsInteret />} />
            <Route path="/horaires" element={<ConsultationHoraires />} />
            <Route path="/carte" element={<CarteItineraire />} />
          </Routes>
          <Footer />
        </div>
        {/* Décor supplémentaire : bulles colorées */}
        <div style={{position:'fixed',top:0,left:0,width:'100vw',height:'100vh',zIndex:0,pointerEvents:'none'}}>
          <svg width="100%" height="100%" style={{position:'absolute',top:0,left:0}}>
            <circle cx="8%" cy="12%" r="60" fill="#00B8D4" opacity="0.18" />
            <circle cx="92%" cy="18%" r="40" fill="#FFD700" opacity="0.15" />
            <circle cx="20%" cy="80%" r="50" fill="#ff6f61" opacity="0.13" />
            <circle cx="80%" cy="90%" r="70" fill="#007bff" opacity="0.10" />
          </svg>
        </div>
        <style>{`
          @media (max-width: 900px) {
            .app-main-flex {
              flex-direction: column !important;
              gap: 24px !important;
            }
          }
          @media (max-width: 600px) {
            .app-main-flex {
              flex-direction: column !important;
              gap: 16px !important;
              padding: 0 !important;
            }
            .app-main-col {
              min-width: 100% !important;
              max-width: 100% !important;
            }
          }
        `}</style>
      </div>
    </Router>
  );
}

export default App;
