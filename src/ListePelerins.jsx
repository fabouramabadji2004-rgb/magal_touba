
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import ModifierPelerin from './ModifierPelerin';

function ListePelerins() {
  const [pelerins, setPelerins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8000/api/pilgrims')
      .then(res => {
        setPelerins(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleModif = (modifPelerin) => {
    setPelerins(pelerins.map(p => p.id === modifPelerin.id ? modifPelerin : p));
    setEditId(null);
  };

  if (loading) return <div>Chargement...</div>;

  return (
    <div style={{background:'#fff',borderRadius:'12px',boxShadow:'0 2px 8px rgba(0,0,0,0.07)',padding:'2em',margin:'24px 0'}}>
      <h3 style={{color:'#007bff',marginBottom:'1em'}}>Liste des pèlerins</h3>
      <ul style={{listStyle:'none',padding:0}}>
        {pelerins.map(p => (
          <li key={p.id} style={{marginBottom:'10px',fontSize:'1.1em'}}>
            <span style={{fontWeight:'bold'}}>{p.nom}</span> <span style={{color:'#555'}}>({p.ville})</span>
            <button style={{marginLeft:'12px',background:'#007bff',color:'#fff',border:'none',borderRadius:'4px',padding:'4px 10px',cursor:'pointer'}} onClick={() => setEditId(p.id)}>Modifier</button>
            {editId === p.id && (
              <ModifierPelerin pelerin={p} onModif={handleModif} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListePelerins;
