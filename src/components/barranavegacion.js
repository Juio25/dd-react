import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';


export const barranavegacion = () => {
  return (
    <Navbar expand="lg" className="bg-body-tertiary mi-navbar-custom">
        <Container className='contenedor-barra'>
            <Navbar.Brand href="/Homepage"><img src='./img/DDLogo.png' id='Logo'></img></Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mx-auto">
                <Nav.Link href="/homepage#clases" className='nav-item'>Clases</Nav.Link>
                <Nav.Link href="/homepage#profesores" className='nav-item'>Profesores</Nav.Link>
                <Nav.Link href="/homepage#equipos" className='nav-item'>Equipos</Nav.Link>
                <Nav.Link href="/homepage#ubicacion" className='nav-item'>Ubicacion</Nav.Link>
            </Nav>
            <Nav className="ms-auto align-items-center gap-2">
              <Nav.Link href="/login" className='nav-item'>Iniciar Sesión</Nav.Link>
              <Nav.Link href="/register" className='nav-item'>Registrate</Nav.Link>
              {/* <Button href="/register" style={{
                backgroundColor: 'transparent',
                border: '1px solid #cdcdcd',
                borderRadius: '20px',
                color: '#cdcdcd',
                padding: '6px 18px'
              }} id='boton-nav'>
                Regístrate
              </Button> */}
            </Nav>
            </Navbar.Collapse>
        </Container>
        </Navbar>
  )
}