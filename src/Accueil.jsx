import React, { useState } from 'react';
import NotificationBar from './NotificationBar';
import InscriptionForm from './InscriptionForm';
import FormulairePelerin from './FormulairePelerin';
import ListePelerins from './ListePelerins';
import GestionPointsInteret from './GestionPointsInteret';
import ConsultationHoraires from './ConsultationHoraires';
import CarteItineraire from './CarteItineraire';

function Accueil() {
  const [notification, setNotification] = useState("Bienvenue sur le site du Magal ! Consultez les horaires et inscrivez-vous.");
  return (
    <div style={{padding:'2em'}}>
      <h2 style={{color:'#007bff'}}>Accueil</h2>
       
      <p>Bienvenue sur le site officiel du Magal de Touba.La Communaute Mourite vous souhaite une excellente MAGAL DE TOUBA2025. Retrouvez ici toutes les informations, inscriptions et actualités liées à l'événement.</p>
      {/* Galerie de photos */}
      <div style={{display:'flex',flexWrap:'wrap',gap:'16px',justifyContent:'center',margin:'2em 0'}}>
        {[...Array(12)].map((_,i) => (
          <img key={i} src={`/photos/photo${i+1}.jpg`} alt={`Magal ${i+1}`} style={{width:'180px',height:'120px',objectFit:'cover',borderRadius:'10px',boxShadow:'0 2px 8px rgba(0,0,0,0.08)'}} />
        ))}
      </div>
      <NotificationBar message={notification} onClose={() => setNotification("")} />
      <InscriptionForm onInscription={msg => setNotification(msg)} />
      <FormulairePelerin />
      <ListePelerins />
      <GestionPointsInteret />
      <ConsultationHoraires />
      <CarteItineraire />
    </div>
  );
}

export default Accueil;
