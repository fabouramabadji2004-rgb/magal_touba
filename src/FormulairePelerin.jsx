import React, { useState } from 'react';
import axios from 'axios';

function FormulairePelerin({ onAjout }) {
  const [nom, setNom] = useState('');
  const [ville, setVille] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      // Ajout du pèlerin
      const res = await axios.post('http://localhost:8000/api/pilgrims', { nom, ville, email });
      // Envoi de l'email de confirmation
      await axios.post('http://localhost:8000/api/send-email', {
        email,
        message: `Bonjour ${nom}, votre inscription au Magal a bien été enregistrée !`
      });
      setNom('');
      setVille('');
      setEmail('');
      setLoading(false);
      setSuccess('Inscription réussie ! Un email de confirmation a été envoyé.');
      if (onAjout) onAjout(res.data);
    } catch (err) {
      let msg = 'Erreur lors de l\'ajout ou de l\'envoi du SMS';
      if (err.response && err.response.data && err.response.data.error) {
        msg += ` : ${err.response.data.error}`;
      }
      setError(msg);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{background:'#fff',borderRadius:'12px',boxShadow:'0 2px 8px rgba(0,0,0,0.07)',padding:'2em',margin:'24px 0'}}>
      <h3 style={{color:'#007bff',marginBottom:'1em'}}>Ajouter un pèlerin</h3>
      <div style={{marginBottom:'1em'}}>
        <input type="text" value={nom} onChange={e => setNom(e.target.value)} placeholder="Nom" required style={{padding:'8px',width:'100%',borderRadius:'6px',border:'1px solid #ccc'}} />
      </div>
      <div style={{marginBottom:'1em'}}>
        <input type="text" value={ville} onChange={e => setVille(e.target.value)} placeholder="Ville" required style={{padding:'8px',width:'100%',borderRadius:'6px',border:'1px solid #ccc'}} />
      </div>
      <div style={{marginBottom:'1em'}}>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required style={{padding:'8px',width:'100%',borderRadius:'6px',border:'1px solid #ccc'}} />
      </div>
      <button type="submit" disabled={loading} style={{background:'#28a745',color:'#fff',padding:'10px 20px',border:'none',borderRadius:'6px',fontWeight:'bold',cursor:'pointer'}}>
        {loading ? 'Ajout...' : 'Ajouter'}
      </button>
  {error && <div style={{color:'red',marginTop:'1em'}}>{error}</div>}
  {success && <div style={{color:'green',marginTop:'1em',fontWeight:'bold'}}>{success}</div>}
    </form>
  );
}

export default FormulairePelerin;
