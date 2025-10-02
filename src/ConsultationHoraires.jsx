import React, { useState } from 'react';

const horaires = [
  {
    jour: 'Lundi',
    heure: '08:00 - 18:00',
    evenements: [
      { nom: "Accueil des pèlerins", debut: "08:00", fin: "09:00" },
      { nom: "Ouverture du site", debut: "09:15", fin: "10:00" },
      { nom: "Présentation des responsables", debut: "10:15", fin: "11:00" }
    ]
  },
  {
    jour: 'Mardi',
    heure: '08:00 - 18:00',
    evenements: [
      { nom: "Conférence religieuse", debut: "08:30", fin: "10:00" },
      { nom: "Atelier de discussion", debut: "10:15", fin: "12:00" },
      { nom: "Rencontre avec les guides", debut: "14:00", fin: "15:30" }
    ]
  },
  {
    jour: 'Mercredi',
    heure: '08:00 - 18:00',
    evenements: [
      { nom: "Distribution des repas", debut: "12:00", fin: "13:00" },
      { nom: "Séance de prière", debut: "13:15", fin: "14:00" },
      { nom: "Animation culturelle", debut: "15:00", fin: "16:30" }
    ]
  },
  {
    jour: 'Jeudi',
    heure: '08:00 - 18:00',
    evenements: [
      { nom: "Visite guidée", debut: "09:00", fin: "11:00" },
      { nom: "Exposition historique", debut: "11:15", fin: "12:30" },
      { nom: "Rencontre avec les anciens pèlerins", debut: "14:00", fin: "15:00" }
    ]
  },
  {
    jour: 'Vendredi',
    heure: '08:00 - 18:00',
    evenements: [
      { nom: "Grande prière collective", debut: "12:00", fin: "13:00" },
      { nom: "Lecture du Coran", debut: "13:15", fin: "14:00" },
      { nom: "Distribution de cadeaux", debut: "15:00", fin: "16:00" }
    ]
  },
  {
    jour: 'Samedi',
    heure: '09:00 - 16:00',
    evenements: [
      { nom: "Départ des pèlerins", debut: "09:00", fin: "10:00" },
      { nom: "Remise de certificats", debut: "10:15", fin: "11:00" }
    ]
  },
  {
    jour: 'Dimanche',
    heure: 'Fermé',
    evenements: [
      { nom: "Aucun événement", debut: "-", fin: "-" }
    ]
  },
];

function ConsultationHoraires() {
  const [selectedJour, setSelectedJour] = useState(null);

  const tableStyle = {
    width: '100%',
    textAlign: 'center',
    borderCollapse: 'collapse',
    background: '#f8f9fa',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
  };
  const thStyle = {
    background: '#007bff',
    color: 'white',
    padding: '10px',
    fontSize: '1.1em',
    border: '1px solid #dee2e6'
  };
  const tdStyle = {
    padding: '8px',
    border: '1px solid #dee2e6',
    background: '#fff'
  };
  const eventStyle = {
    background: '#e9ecef',
    borderRadius: '8px',
    padding: '12px',
    margin: '10px 0',
    boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
  };
  const buttonStyle = {
    background: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    padding: '7px 14px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background 0.2s'
  };

  return (
    <div>
      <div style={{width:'100%',textAlign:'center',marginBottom:'1.5em'}}>
        <h2 style={{margin:'0',fontSize:'2em',color:'#007bff',fontWeight:'bold',letterSpacing:'1px'}}>🕒 Horaires des événements du Magal</h2>
        <div style={{height:'3px',width:'60px',background:'#007bff',margin:'12px auto 0',borderRadius:'2px'}}></div>
      </div>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Jour</th>
            <th style={thStyle}>Horaires</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {horaires.map((h, idx) => (
            <React.Fragment key={idx}>
              <tr>
                <td style={tdStyle}>{h.jour}</td>
                <td style={tdStyle}>{h.heure}</td>
                <td style={tdStyle}>
                  <button style={buttonStyle} onClick={() => setSelectedJour(selectedJour === idx ? null : idx)}>
                    {selectedJour === idx ? 'Fermer' : 'Voir les événements'}
                  </button>
                </td>
              </tr>
              {selectedJour === idx && (
                <tr>
                  <td colSpan={3} style={{background:'#f1f3f4'}}>
                    <ul style={{listStyle:'none', padding:0}}>
                      <li style={{marginBottom:'8px'}}><strong style={{color:'#007bff'}}>Horaires :</strong> {h.heure}</li>
                      {h.evenements.map((ev, i) => (
                        <li key={i} style={eventStyle}>
                          <strong style={{color:'#28a745'}}>{ev.nom}</strong> <br />
                          <span style={{color:'#6c757d'}}>Heure : {ev.debut} - {ev.fin}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ConsultationHoraires;
