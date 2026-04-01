import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Footer } from '../components/Footer';
// import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';

export const LandingPage = () => {
  return (
    
    <div style={{background: 'linear-gradient(130deg, white 20%, #EFB6C8 31%, #8174A0 60%)', minHeight: '100vh'}}>
        <Navbar expand="lg" className="bg-body-tertiary mi-navbar-custom">
        <Container className='contenedor-barra'>
            <Navbar.Brand href="#home"><img src='./img/DDLogo.png' id='Logo'></img></Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mx-auto">
                <Nav.Link href="#home" className='nav-item'>Explore</Nav.Link>
                <Nav.Link href="#link" className='nav-item'>Classes</Nav.Link>
                <Nav.Link href="#link" className='nav-item'>FAQ</Nav.Link>
            </Nav>
            </Navbar.Collapse>
        </Container>
        </Navbar>
        <container className='section-1'>
            <container>
                <br></br><br></br>
                <h1 className='tit-landing' style={{fontFamily: "'Noto Sans', sans-serif", fontSize: '80px'}}>EL MEJOR <br></br>ESTUDIO <br></br>DE BAILE</h1>
                <container className='cont-img'>
                    <div>
                        <h2 style={{fontSize: '20px'}}>Academia de Baile</h2>
                        <img src='./img/US-icon.png' className='image-service'></img>
                    </div>
                    <div>
                        <h2 style={{fontSize: '20px'}}>Agencia de Chambelanes</h2>
                        <img src='./img/SD-icon.png' className='image-service'></img>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
                        <a href='#Servicios' style={{color:'black', textDecoration:'none'}}><h2 style={{fontSize:'30px'}}>Ver Servicios <img src='./img/icono-flecha-abajo.png' style={{height:'20px'}}></img></h2></a>
                    </div>
                </container>
            </container>
            <container className='cont-lateral'>
                <img src='./img/img-lateral.png' className='image-lateral'></img>
            </container>
        </container>
        <container className='cont-section2' style={{marginTop:'10%'}}>
            <container> 
                <h2 className='Conocenos' style={{fontSize:'50px', fontFamily: "'Noto Sans', sans-serif", marginLeft:'20px', fontWeight:'300', marginTop:'20%'}}>Conócenos</h2><br></br>
                <p style={{fontSize:'25px', fontFamily: "'Roboto', sans-serif", marginLeft:'20px'}}>Somos una academia de baile con más de 10 años de <br></br>
                    experiencia en la rama. Ofrecemos excelente calidad y <br></br>
                    manejo en nuestras clases, contamos con las mejores <br></br>
                    instalaciones y los mejores instructores de todo Durango. <br></br>
                    Ven y conócenos, atrévete a experimentar algo nuevo y <br></br>
                    ser un experto en baile.</p>
            </container>
            <container className='cont-section2'>
                <div>
                <img src='./img/academia-img.jpg' className='img-academia' style={{height:'300px', borderRadius:'20px', marginLeft:'20%', marginTop:'15%'}}></img>
                
                </div>
                
            </container>
        </container>

        <h1 style={{marginTop:'20%', textAlign:'center', fontFamily:"'Poppins', sans-serif", fontWeight:'800', fontStyle:'normal'}} id='Servicios'>¿Qué Estas Buscando Hoy?</h1>
        <container className="card-opciones" style={{marginTop:'60px'}}> 
            <h2 style={{textAlign:'center', fontFamily:"'Poppins', sans-serif", fontWeight:'600', fontStyle:'normal'}}>Agencia</h2>
            <h2 style={{textAlign:'center', fontFamily:"'Poppins', sans-serif", fontWeight:'600', fontStyle:'normal'}}>Academia</h2>
        </container>

        <container className="card-opciones" style={{marginTop:'15px'}}>
            <Card className='Card-Servicio' style={{
                backgroundImage: "url('/img/agencia-card-bg.jpg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
            }}>
                <Card.Body className='info-card' style={{position: 'absolute', bottom: '20px', left: '0', right: '0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px'}}>
                    <Card.Title style={{fontFamily: "'Poppins', sans-serif", fontWeight:'300', fontStyle:'normal'}}>Producción · Shows · Coreografías</Card.Title>
                    {/* <Card.Text>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                    </Card.Text> */}
                    <Button style={{backgroundColor:'#391345'}}>Explorar</Button>
                </Card.Body>
            </Card>
            
            <a href='/Homepage'>
            <Card className='Card-Servicio' style={{
                backgroundImage: "url('/img/academia-card-bg.jpg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                justifyContent:'center'
            }}>
                <Card.Body className='info-card' style={{position: 'absolute', bottom: '20px', left: '0', right: '0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px'}}>
                    <Card.Title style={{fontFamily: "'Poppins', sans-serif", fontWeight:'300', fontStyle:'normal'}}>Clases · Coreografías · Estilo Urbano</Card.Title>
                    {/* <Card.Text>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                    </Card.Text> */}
                    <Button style={{backgroundColor:'#391345'}} href='/Homepage'>Explorar</Button>
                </Card.Body>
            </Card>
            </a>
        </container>
        <br></br>
        <div style={{marginTop:'5%'}}>
            <Footer />
        </div>

    </div>
  )
}
