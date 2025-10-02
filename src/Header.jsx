// ...existing code...
function Header(){
            const animatedH1 = {
                width: 'calc(100vw - 1cm)',
                boxSizing: 'border-box',
                display: 'block',
                textAlign: 'center',
                color: '#111',
                fontSize: '2.6em',
                fontWeight: 'bold',
                margin: '0.5cm 0.5cm 2.5em 0.5cm',
                letterSpacing: '2px',
                textShadow: '0 0 12px #1DE9B6, 0 0 24px #00B8D4',
                transition: 'color 0.3s',
            };
                return (
                    <header>  
                        <h1 style={animatedH1}>BIENVENUE DANS LE SITE D'INSCRIPTION POUR LE MAGAL DE TOUBA </h1>
                    </header>
                );
}
export default Header