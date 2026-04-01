import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import { useState, useEffect } from 'react';
import axios from 'axios';

// const hero =[
//     {titulo: "Who?\n ¿Quién se robo la navidad?\n Un espectaculo de danza urbana que mezcla energía, emoción y espiritu navideño.", subtitulo: "Este diciembre, nuestra academia presenta un show único donde la danza urbana y la magia navideña se encuentran.\n WHO? es una experiencia llena de ritmo, emoción y talento que no te puedes perder.", fondo: "./img/hero_section/Herosectionbg1.jpg"}
// ]

export const HeroSection = () => {

    const [eventos, setEventos] = useState([]);
    const [promos, setPromos] = useState([]);
    useEffect(() => {
        axios.get('http://localhost:80/api/eventos').then(function(response) {
            setEventos(response.data.eventos);
            console.log("Hero Section Eventos",response.data);
          });
      }, []);

    useEffect(() => {
        axios.get('http://localhost:80/api/promos').then(function(response) {
            setPromos(response.data.promos);
            console.log("Hero Section Promos",response.data);
          });
      }, []);
  return (
    <div>
        <Carousel>
            <Carousel.Item className='carousel-item'>
                    <img src="./img/hero_section/Herosectionbg.jpg" className='hero-img'></img> 
                    <Carousel.Caption>
                    <h1 style={{fontSize:'48px', fontFamily:"'Poppins',sans serif", fontWeight:'600'}}>Donde el movimiento se convierte en identidad</h1>
                    <p style={{fontSize:'20px', fontFamily:"'Poppins',sans serif", fontWeight:'300'}}>Entrena. Crece. Compite. Vive la danza.</p>
                    </Carousel.Caption>
                </Carousel.Item>
            {eventos?.map((heros,l) => (
                <Carousel.Item className='carousel-item' key={l}>
                    <img src={heros.Imagen_url} className='hero-img'></img> 
                    <Carousel.Caption>
                    <h1 style={{fontSize:'48px', fontFamily:"'Poppins',sans serif", fontWeight:'600'}}>{heros.Titulo}</h1>
                    <p style={{fontSize:'20px', fontFamily:"'Poppins',sans serif", fontWeight:'300'}}>{heros.Subtitulo}</p>
                    </Carousel.Caption>
                </Carousel.Item>
            ))}
            {promos?.map((heros,l) => (
                <Carousel.Item className='carousel-item' key={l}>
                    <img src={heros.Imagen_url} className='hero-img'></img> 
                    <Carousel.Caption>
                    <h1 style={{fontSize:'48px', fontFamily:"'Poppins',sans serif", fontWeight:'600'}}>{heros.Nombre}</h1>
                    <p style={{fontSize:'20px', fontFamily:"'Poppins',sans serif", fontWeight:'300'}}>{heros.Descripcion}</p>
                    </Carousel.Caption>
                </Carousel.Item>
            ))}
        </Carousel>
    </div>
  )
}
