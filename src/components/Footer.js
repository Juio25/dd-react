import React from 'react'
import { Nav } from 'react-bootstrap';

export const Footer = () => {
  return (
    <div>
        <footer style={{
            backgroundColor: '#0d0d0d',
            color: 'white',
            padding: '60px 80px 20px 80px',
            }}>
            
            {/* Contenido principal */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
                gap: '40px',
                marginBottom: '40px',
            }}>

                {/* Logo y descripción */}
                <div>
                <h2 style={{ color: '#7b6fcf', fontWeight: 'bold' }}>D&D</h2>
                <p style={{ color: '#aaa', fontSize: '14px' }}>Academia y showdance</p>
                </div>

                {/* Compañía */}
                <div>
                <h6 style={{ fontWeight: 'bold', marginBottom: '16px' }}>Compañía</h6>
                <Nav className="flex-column" style={{ gap: '8px' }}>
                    <Nav.Link href="#" style={{ color: '#aaa', padding: 0 }}>Acerca de</Nav.Link>
                    <Nav.Link href="#" style={{ color: '#aaa', padding: 0 }}>Generic</Nav.Link>
                    <Nav.Link href="#" style={{ color: '#aaa', padding: 0 }}>Generic</Nav.Link>
                </Nav>
                </div>

                {/* Contacto */}
                <div>
                <h6 style={{ fontWeight: 'bold', marginBottom: '16px' }}>Contacto</h6>
                <Nav className="flex-column" style={{ gap: '8px' }}>
                    <Nav.Link href="#" style={{ color: '#aaa', padding: 0 }}>Ayuda/FAQ</Nav.Link>
                    <Nav.Link href="#" style={{ color: '#aaa', padding: 0 }}>Generic</Nav.Link>
                    <Nav.Link href="#" style={{ color: '#aaa', padding: 0 }}>Generic</Nav.Link>
                </Nav>
                </div>

                {/* Más */}
                <div>
                <h6 style={{ fontWeight: 'bold', marginBottom: '16px' }}>Más</h6>
                <Nav className="flex-column" style={{ gap: '8px' }}>
                    <Nav.Link href="#" style={{ color: '#aaa', padding: 0 }}>Academia</Nav.Link>
                    <Nav.Link href="#" style={{ color: '#aaa', padding: 0 }}>Generic</Nav.Link>
                    <Nav.Link href="#" style={{ color: '#aaa', padding: 0 }}>Generic</Nav.Link>
                </Nav>
                </div>

                {/* Redes sociales */}
                <div>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                    {/* Reemplaza los div por tus imágenes de Facebook e Instagram */}
                    <div style={{
                    width: '40px', height: '40px', borderRadius: '50%',
                    backgroundColor: '#3b5998', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer'
                    }}>
                    <img src="./img/facebook-icon.png" alt="Facebook" style={{ height: '20px' }} />
                    </div>
                    <div style={{
                    width: '40px', height: '40px', borderRadius: '50%',
                    background: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer'
                    }}>
                    <img src="/img/instagram-icon.png" alt="Instagram" style={{ height: '20px' }} />
                    </div>
                </div>
                <p style={{ fontWeight: 'bold' }}>Síguenos</p>
                </div>

            </div>

            {/* Línea divisora */}
            <hr style={{ borderColor: '#333' }} />

            {/* Copyright */}
            <p style={{ textAlign: 'center', color: '#aaa', fontSize: '13px', marginTop: '16px' }}>
                Todos los derechos reservados@D&D.com
            </p>

        </footer>
    </div>
  )
}
