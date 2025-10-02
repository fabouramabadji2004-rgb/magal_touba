import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Exemple de points d'intérêt avec coordonnées (Touba fictif)
const pointsInteret = [
  { nom: 'Grande Mosquée', position: [14.8628, -15.8794], description: 'Lieu de prière principal.' },
  { nom: 'Restaurant Baraka', position: [14.8605, -15.8770], description: 'Cuisine locale.' },
  { nom: 'Centre Médical Touba', position: [14.8642, -15.8812], description: 'Urgences et soins médicaux.' }
];

function CarteItineraire() {
  const [userPosition, setUserPosition] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => setUserPosition([pos.coords.latitude, pos.coords.longitude]),
        err => setUserPosition(null)
      );
    }
  }, []);

  return (
    <div style={{float:'left',width:'48%',minWidth:'320px',marginRight:'2%',marginBottom:'32px'}}>
      <h2 style={{textAlign:'center',color:'#00B8D4'}}>Carte & Itinéraires</h2>
      <MapContainer center={[14.8628, -15.8794]} zoom={15} style={{height:'400px',width:'100%',borderRadius:'16px',boxShadow:'0 2px 8px rgba(0,0,0,0.08)'}}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {pointsInteret.map((p, idx) => (
          <Marker key={idx} position={p.position} eventHandlers={{ click: () => setSelected(p) }}>
            <Popup>
              <strong>{p.nom}</strong><br/>{p.description}
              <br/>
              {userPosition && (
                <button onClick={() => setSelected(p)} style={{marginTop:'8px',background:'#00B8D4',color:'white',border:'none',borderRadius:'6px',padding:'6px 14px',cursor:'pointer'}}>Voir l'itinéraire</button>
              )}
            </Popup>
          </Marker>
        ))}
        {userPosition && (
          <Marker position={userPosition}>
            <Popup>Votre position</Popup>
          </Marker>
        )}
        {userPosition && selected && (
          <Polyline positions={[userPosition, selected.position]} color="#00B8D4" />
        )}
      </MapContainer>
      {selected && userPosition && (
        <div style={{marginTop:'16px',background:'#e0eafc',borderRadius:'8px',padding:'16px',boxShadow:'0 1px 4px rgba(0,0,0,0.07)'}}>
          <strong style={{color:'#00B8D4'}}>{selected.nom}</strong><br/>
          <span style={{color:'#888'}}>Itinéraire affiché depuis votre position.</span>
        </div>
      )}
    </div>
  );
}

export default CarteItineraire;
