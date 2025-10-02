import React, { useState } from 'react';
import axios from 'axios';

function ModifierPelerin({ pelerin, onModif }) {
  const [nom, setNom] = useState(pelerin.nom);
  const [ville, setVille] = useState(pelerin.ville);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.put(`http://localhost:8000/api/pilgrims/${pelerin.id}`, { nom, ville });
      setLoading(false);
      if (onModif) onModif(res.data);
    } catch (err) {
      setError('Erreur lors de la modification');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{background:'#fff',borderRadius:'12px',boxShadow:'0 2px 8px rgba(0,0,0,0.07)',padding:'2em',margin:'24px 0'}}>
      <h3 style={{color:'#007bff',marginBottom:'1em'}}>Modifier le pèlerin</h3>
      <div style={{marginBottom:'1em'}}>
        <input type="text" value={nom} onChange={e => setNom(e.target.value)} placeholder="Nom" required style={{padding:'8px',width:'100%',borderRadius:'6px',border:'1px solid #ccc'}} />
      </div>
      <div style={{marginBottom:'1em'}}>
        <input type="text" value={ville} onChange={e => setVille(e.target.value)} placeholder="Ville" required style={{padding:'8px',width:'100%',borderRadius:'6px',border:'1px solid #ccc'}} />
      </div>
      <button type="submit" disabled={loading} style={{background:'#007bff',color:'#fff',padding:'10px 20px',border:'none',borderRadius:'6px',fontWeight:'bold',cursor:'pointer'}}>
        {loading ? 'Modification...' : 'Modifier'}
      </button>
      {error && <div style={{color:'red',marginTop:'1em'}}>{error}</div>}
    </form>
  );
}

export default ModifierPelerin;
