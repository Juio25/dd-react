import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { useState, useEffect } from 'react';
import axios from 'axios';
// const profesor = [
//   { nombre: 'Guadalupe Guevara', especialidad: 'Coreografa Latino', img: './img/profesores/profesor1.jpg' },
//   { nombre: 'Nathalia Martinez', especialidad: 'Coreografa K-pop', img: './img/profesores/profesor2.jpg' },
//   { nombre: 'Mailene Montoya', especialidad: 'Coreografa Jazz', img: './img/profesores/profesor3.avif' },
//   { nombre: 'Christofer Gonzales', especialidad: 'Coreografo Urbano', img: './img/profesores/profesor4.jpg' },
// ];

export const ProfesorCarousel = () => {
  // Movimos los settings aquí adentro para que el componente los reconozca
  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "60px",
    slidesToShow: 3,
    speed: 500
  };
  const [profesor, setProfesor] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    axios.get('http://localhost:80/api/profesores').then(function(response) {
            setProfesor(response.data.profesores);
            setLoading(false);
            console.log("Profesores activos",response.data)
          });
  }, [])
  return (
    <div className="slider-container" style={{ width: "100%", overflow: "hidden", marginTop:'5%' }}>
      <Slider {...settings}>
        {profesor?.map((profe,i) => (
          <a href={`/Profesor/${profe.ID_Info}`} key={i}>
          <div className="slide-item">
            <img src={profe.Img_url}></img>
            <div className='slide-description'>
              <strong>{profe.Nombre}</strong>
              <p>{profe.Especialidad}</p>
              <a href="#">Conoceme!</a>
            </div>
          </div>
          </a>
        ))}
      </Slider>
    </div>
  );
};

export default ProfesorCarousel;