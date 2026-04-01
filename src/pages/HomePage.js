import React from 'react'
import { barranavegacion as Barranavegacion } from '../components/barranavegacion';
import { Ubicacion } from '../components/Ubicacion';
import { EquiposCompetencia } from '../components/EquiposCompetencia';
import { ProfesorCarousel } from '../components/ProfesorCarousel';
import { HeroSection } from '../components/HeroSection';
import { Clases } from '../components/Clases';
import { Footer } from '../components/Footer';
import { SobreNosotros } from '../components/SobreNosotros';

export const HomePage = () => {
  return (
    <div className="App">
      <Barranavegacion />
      <HeroSection />
      <img src='./img/decoracion_fondo.png' className='deco-img'></img>
      <div style={{marginTop:'10%'}} id='clase-div-homepage'>
        <h2 id='clases'>Nuestras Clases</h2>
        <p>¡Descubre el ritmo que llevas dentro! Únete a nuestras clases de baile y aprende de los mejores, sin importar tu nivel. Conecta con la música, mejora tu técnica y diviértete mientras bailas. ¡Reserva tu clase prueba gratis hoy y deja que el movimiento te lleve!</p>
        <Clases />
      </div>
      <div style={{marginTop:'10%'}}>
        <h2 id='profesores'>Nuestros Profesores</h2>
        <p>Desde ritmos latinos hasta danza contemporánea, nuestros profesores combinan experiencia, talento y dedicación para ayudarte a alcanzar tu máximo potencial.</p>
        <ProfesorCarousel />
      </div> 
      <div style={{marginTop:'10%'}}>
        <h2 id='equipos'>Nuestros equipos De Competencia</h2>
        <p>En nuestra academia, llevamos el baile al siguiente nivel con nuestros Equipos de Competencia, diseñados para bailarines apasionados que buscan perfeccionar su técnica, elevar su rendimiento y representar a nuestra academia en escenarios nacionales e internacionales.</p>
        <EquiposCompetencia />
      </div>
      <div style={{marginTop:'10%'}}>
        <SobreNosotros />
      </div>
      <img src='./img/decoracion_fondo.png' className='deco-img2'></img>
      <div style={{marginTop:'10%'}} id='ubi-div-homepage'>
        <h2 id='ubicacion'>Donde Nos Encontramos</h2>
        <p>Mascareñas 207  Zona Centro, entre Donato guerra y C.antonio norman fuentes</p>
        <Ubicacion />
      </div>
      <div style={{marginTop:'5%'}}>
        <Footer />
      </div>
      
    </div>
  )
}