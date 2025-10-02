import React, { useState } from 'react';

function InscriptionForm({ onInscription }) {
  const [form, setForm] = useState({
    nom: '',
    prenom: '',
    telephone: '',
    adresse: '',
    sexe: '',
    provenance: '',
    dateInscription: '',
    profession: '',
  });
  const [pelerins, setPelerins] = useState([]);
  const [errors, setErrors] = useState({});

  // Regex pour valider les champs
  const regexNom = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/;
  const regexPrenom = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/;
  const regexTelephone = /^\d{9,15}$/;
  const regexAdresse = /^[A-Za-z0-9À-ÖØ-öø-ÿ\s,'-]+$/;
  const regexProvenance = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/;
  const regexProfession = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/;

  const validate = () => {
    const newErrors = {};
    if (!regexNom.test(form.nom)) {
      newErrors.nom = "Le nom ne doit contenir que des lettres et espaces.";
    }
    if (!regexPrenom.test(form.prenom)) {
      newErrors.prenom = "Le prénom ne doit contenir que des lettres et espaces.";
    }
    if (!regexTelephone.test(form.telephone)) {
      newErrors.telephone = "Le téléphone doit contenir uniquement des chiffres (9 à 15).";
    }
    if (!regexAdresse.test(form.adresse)) {
      newErrors.adresse = "L'adresse contient des caractères non autorisés.";
    }
    if (!form.sexe) {
      newErrors.sexe = "Veuillez sélectionner le sexe.";
    }
    if (!regexProvenance.test(form.provenance)) {
      newErrors.provenance = "La provenance ne doit contenir que des lettres et espaces.";
    }
    if (!form.dateInscription) {
      newErrors.dateInscription = "Veuillez choisir la date d'inscription.";
    }
    if (!regexProfession.test(form.profession)) {
      newErrors.profession = "La profession ne doit contenir que des lettres et espaces.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setPelerins([...pelerins, form]);
    setForm({ nom: '', prenom: '', telephone: '', adresse: '', sexe: '', provenance: '', dateInscription: '', profession: '' });
    if (onInscription) {
      onInscription("Inscription réussie ! Bienvenue, " + form.nom + " " + form.prenom + ".");
    }
  };

  // Styles modernes pour le formulaire
  const formContainer = {
    maxWidth: '500px',
    margin: '30px auto',
    background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)',
    borderRadius: '16px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
    padding: '32px 24px',
    fontFamily: 'Segoe UI, Arial, sans-serif',
  };
  const inputStyle = {
    width: '100%',
    padding: '10px',
    margin: '10px 0',
    borderRadius: '8px',
    border: '1px solid #b0c4de',
    fontSize: '1em',
    boxSizing: 'border-box',
    outline: 'none',
    transition: 'border 0.2s',
    background: '#f7fbff',
  };
  const errorInputStyle = {
    ...inputStyle,
    border: '2px solid #e74c3c',
    background: '#fff6f6',
  };
  const labelStyle = {
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: '4px',
    display: 'block',
  };
  const buttonStyle = {
    width: '100%',
    padding: '12px',
    background: 'linear-gradient(90deg, #007bff 0%, #00c6ff 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    fontSize: '1.1em',
    cursor: 'pointer',
    marginTop: '16px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
  };
  const errorText = {
    color: '#e74c3c',
    fontSize: '0.95em',
    marginBottom: '8px',
  };
  const listStyle = {
    background: '#f7fbff',
    borderRadius: '8px',
    padding: '16px',
    marginTop: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.07)'
  };

  // Animation du titre
  const animatedTitle = {
    textAlign: 'center',
    color: '#007bff',
    marginBottom: '24px',
    fontSize: '2em',
    letterSpacing: '2px',
    fontWeight: 'bold',
    animation: 'pulseTitle 1.5s infinite',
  };

  // Ajout de la keyframes dans une balise style
  const keyframes = `@keyframes pulseTitle {
    0% { text-shadow: 0 0 0 #00c6ff; }
    50% { text-shadow: 0 0 16px #00c6ff, 0 0 32px #007bff; }
    100% { text-shadow: 0 0 0 #00c6ff; }
  }`;

  return (
    <div style={formContainer}>
      <style>{keyframes}</style>
      <h2 style={animatedTitle}>Formulaire d'inscription des pèlerins</h2>
      <form onSubmit={handleSubmit}>
        <label style={labelStyle}>Nom</label>
        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={form.nom}
          onChange={handleChange}
          required
          style={errors.nom ? errorInputStyle : inputStyle}
        />
        {errors.nom && <div style={errorText}>{errors.nom}</div>}
        <label style={labelStyle}>Prénom</label>
        <input
          type="text"
          name="prenom"
          placeholder="Prénom"
          value={form.prenom}
          onChange={handleChange}
          required
          style={errors.prenom ? errorInputStyle : inputStyle}
        />
        {errors.prenom && <div style={errorText}>{errors.prenom}</div>}
        <label style={labelStyle}>Téléphone</label>
        <input
          type="tel"
          name="telephone"
          placeholder="Téléphone"
          value={form.telephone}
          onChange={handleChange}
          required
          style={errors.telephone ? errorInputStyle : inputStyle}
        />
        {errors.telephone && <div style={errorText}>{errors.telephone}</div>}
        <label style={labelStyle}>Adresse</label>
        <input
          type="text"
          name="adresse"
          placeholder="Adresse"
          value={form.adresse}
          onChange={handleChange}
          required
          style={errors.adresse ? errorInputStyle : inputStyle}
        />
        {errors.adresse && <div style={errorText}>{errors.adresse}</div>}
        <label style={labelStyle}>Sexe</label>
        <select
          name="sexe"
          value={form.sexe}
          onChange={handleChange}
          required
          style={errors.sexe ? errorInputStyle : inputStyle}
        >
          <option value="">Sexe</option>
          <option value="Masculin">Masculin</option>
          <option value="Féminin">Féminin</option>
        </select>
        {errors.sexe && <div style={errorText}>{errors.sexe}</div>}
        <label style={labelStyle}>Provenance</label>
        <input
          type="text"
          name="provenance"
          placeholder="Provenance"
          value={form.provenance}
          onChange={handleChange}
          required
          style={errors.provenance ? errorInputStyle : inputStyle}
        />
        {errors.provenance && <div style={errorText}>{errors.provenance}</div>}
        <label style={labelStyle}>Date d'inscription</label>
        <input
          type="date"
          name="dateInscription"
          value={form.dateInscription}
          onChange={handleChange}
          required
          style={errors.dateInscription ? errorInputStyle : inputStyle}
        />
        {errors.dateInscription && <div style={errorText}>{errors.dateInscription}</div>}
        <label style={labelStyle}>Profession</label>
        <input
          type="text"
          name="profession"
          placeholder="Profession"
          value={form.profession}
          onChange={handleChange}
          required
          style={errors.profession ? errorInputStyle : inputStyle}
        />
        {errors.profession && <div style={errorText}>{errors.profession}</div>}
        <button type="submit" style={buttonStyle}>Inscrire</button>
      </form>
      <h3 style={{textAlign:'center', color:'#007bff', marginTop:'32px'}}>Liste des pèlerins inscrits</h3>
      <ul style={listStyle}>
        {pelerins.map((p, idx) => (
          <li key={idx} style={{marginBottom:'10px', padding:'8px', borderBottom:'1px solid #e0eafc'}}>
            <strong style={{color:'#007bff'}}>{p.nom} {p.prenom}</strong> | <span style={{color:'#555'}}>{p.sexe}</span> | <span style={{color:'#555'}}>{p.profession}</span> <br />
            <span style={{color:'#888'}}>Téléphone:</span> {p.telephone} | <span style={{color:'#888'}}>Adresse:</span> {p.adresse} <br />
            <span style={{color:'#888'}}>Provenance:</span> {p.provenance} | <span style={{color:'#888'}}>Date d'inscription:</span> {p.dateInscription}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default InscriptionForm;
