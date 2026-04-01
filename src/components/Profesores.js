import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const profesor = [
  { nombre: 'Guadalupe Guevara', especialidad: 'Coreografa Latino', img: './img/profesor1.jpg' },
  { nombre: 'Nathalia Martinez', especialidad: 'Coreografa K-pop', img: './img/profesor2.jpg' },
  { nombre: 'Mailene Montoya', especialidad: 'Coreografa Jazz', img: './img/profesor3.avif' },
  { nombre: 'Christofer Gonzales', especialidad: 'Coreografo Urbano', img: './img/profesor4.jpg' },
];

export const Profesores = () => {
  return (
    <div>
        <Swiper
      modules={[Navigation]}
      navigation
      slidesPerView={3}        // cuántas cards se ven al mismo tiempo
      spaceBetween={20}        // espacio entre cards
      breakpoints={{           // responsive
        320:  { slidesPerView: 1 },
        768:  { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
    >
      {profesor.map((profe, i) => (
        <SwiperSlide key={i}>
          <div className="profe-card">
            <img src={profe.img} alt={profe.nombre} />
            <div className="profe-info">
              <strong>{profe.nombre}</strong>
              <p>{profe.especialidad}</p>
              <a href="#">Conoceme!</a>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
    </div>
  )
}
