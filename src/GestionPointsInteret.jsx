import React, { useState } from 'react';

function GestionPointsInteret() {
  const gestionStyle = {
    marginTop: '5cm'
  };
  const [points, setPoints] = useState([
    { nom: 'Grande Mosquée', type: 'Religieux', adresse: 'Centre-ville', description: 'Lieu de prière principal.' },
    { nom: 'Restaurant Baraka', type: 'Restauration', adresse: 'Rue des Pèlerins', description: 'Cuisine locale et internationale.' },
    { nom: 'Centre Médical Touba', type: 'Santé', adresse: 'Avenue Magal', description: 'Urgences et soins médicaux.' }
  ]);
  const [form, setForm] = useState({ nom: '', type: '', adresse: '', description: '' });
  const [error, setError] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.nom || !form.type || !form.adresse || !form.description) {
      setError('Tous les champs sont obligatoires.');
      return;
    }
    setPoints([...points, form]);
    setForm({ nom: '', type: '', adresse: '', description: '' });
  };

  const handleDelete = idx => {
    setPoints(points.filter((_, i) => i !== idx));
  };

  return (
    <div style={{
      maxWidth:'600px',
      margin:'40px auto',
      background:'#f7fbff',
      borderRadius:'16px',
      boxShadow:'0 2px 8px rgba(0,0,0,0.08)',
      padding:'32px',
      marginTop:'5cm'
    }}>
      <h2 style={{textAlign:'center',color:'#00B8D4',marginBottom:'24px'}}>Gestion des points d'intérêt</h2>
      <form onSubmit={handleSubmit} style={{marginBottom:'24px'}}>
        <input name="nom" value={form.nom} onChange={handleChange} placeholder="Nom du lieu" style={{width:'100%',padding:'10px',margin:'8px 0',borderRadius:'8px',border:'1px solid #b0c4de'}} />
        <input name="type" value={form.type} onChange={handleChange} placeholder="Type (ex: Religieux, Restauration, Santé)" style={{width:'100%',padding:'10px',margin:'8px 0',borderRadius:'8px',border:'1px solid #b0c4de'}} />
        <input name="adresse" value={form.adresse} onChange={handleChange} placeholder="Adresse" style={{width:'100%',padding:'10px',margin:'8px 0',borderRadius:'8px',border:'1px solid #b0c4de'}} />
        <input name="description" value={form.description} onChange={handleChange} placeholder="Description" style={{width:'100%',padding:'10px',margin:'8px 0',borderRadius:'8px',border:'1px solid #b0c4de'}} />
        {error && <div style={{color:'red',marginBottom:'8px'}}>{error}</div>}
        <button type="submit" style={{width:'100%',padding:'12px',background:'#00B8D4',color:'white',border:'none',borderRadius:'8px',fontWeight:'bold',fontSize:'1.1em',marginTop:'8px'}}>Ajouter</button>
      </form>
      <h3 style={{color:'#007bff',marginBottom:'16px'}}>Liste des points d'intérêt</h3>
      <ul style={{listStyle:'none',padding:0}}>
        {points.map((p, idx) => (
          <li key={idx} style={{background:'#e0eafc',borderRadius:'8px',marginBottom:'12px',padding:'16px',boxShadow:'0 1px 4px rgba(0,0,0,0.07)'}}>
            <strong style={{color:'#00B8D4'}}>{p.nom}</strong> <span style={{color:'#555'}}>({p.type})</span><br/>
            <span style={{color:'#888'}}>Adresse:</span> {p.adresse}<br/>
            <span style={{color:'#888'}}>Description:</span> {p.description}<br/>
            <button onClick={()=>handleDelete(idx)} style={{marginTop:'8px',background:'#e74c3c',color:'white',border:'none',borderRadius:'6px',padding:'6px 14px',cursor:'pointer'}}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GestionPointsInteret;
