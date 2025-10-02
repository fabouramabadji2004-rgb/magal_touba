function Footer() {
	return (
		<footer style={{
			background: '#007bff',
			color: 'white',
			textAlign: 'center',
			padding: '18px 0',
			marginTop: '40px',
			fontSize: '1.1em',
			borderRadius: '0 0 16px 16px',
			boxShadow: '0 -2px 8px rgba(0,0,0,0.08)'
		}}>
			© {new Date().getFullYear()} Magal de Touba — Tous droits réservés<br />
			<span style={{fontWeight:'bold',color:'#FFD700'}}>Service d'urgence : 15 15</span>
		</footer>
	);
}

export default Footer;
