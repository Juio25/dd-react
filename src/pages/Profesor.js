import React from 'react'
import { useParams } from "react-router-dom";
import { useState, useEffect } from 'react';
import axios from 'axios';

// const profesors = [
//     {nombre: 'Guadalupe Guevara', especialidad: 'Coreografa Latino', img: './img/profesor2.jpg', descripcion: 'Hola, soy Guadalupe Guevara, un gustio.\n Soy maestra de clases de baile de ritmos latinos, tengo 12 años trabajando como coreografo, y 15 como bailarin. Tengo un gusto especial por enseñar y compartir la esencia musical. Espero puedas unirte a nuestro equipo, me encantaria ser tu coreografo', edad: '27 años', clases: 'Imparto clases de baile urbano los días miércoles y jueves, soy el encargado de dar las clases de prueba también.', nivel: 'avanzado', FB_href:'https://www.facebook.com', IG_href:'https://www.instagram.com', Mail_href:'https://www.gmail.com'}
// ]

export const Profesor = () => {

  const {id} = useParams();
  console.log("El id del profesor es: ",id)
  const [profesors, setProfesors] = useState([]);
      
    
      useEffect(() => {
        axios.get('http://localhost:80/api/profesores_info', {params : { id: id }}).then(function(response) {
            setProfesors(response.data.profesor_info);
            console.log("Info Coreografo: ",response.data);
          });
      }, [id]);

  return (
    <div style={{position:'relative', overflow:'hidden'}}>
        <div> <a href='/Homepage'><img src='./img/atras-icon.png' style={{height:'30px'}} ></img></a></div>
        <img src='./img/decoracion_fondo.png' style={{position: 'absolute',
  top: '-300px',       
  left: '-250px',      
  width: '1700px',    
  zIndex: '-1',       
  pointerEvents: 'none', transform:'rotate(15deg)'}}></img>
        {profesors.map((profe,i) => (
            <div className='profesor-content' key={i} style={{marginTop:'5%'}}>
              <div>
                <h2 style={{textAlign:'center'}}>Holaa! Soy</h2>
                <h1 style={{textAlign:'center'}}>{profe.Nombre}</h1>
                <br></br>
                <div className='desc-profesor'>
                  <div className='info-row'>
                    <h2>Descripción</h2>
                    <p>{profe.Descripcion}</p>
                  </div>
                  <div className='info-row'>
                    <h2>Edad</h2>
                    <p>{profe.Edad}</p>
                  </div>
                  <div className='info-row'>
                    <h2>Especialidad</h2>
                    <p>{profe.Especialidad}</p>
                  </div>
                  <div className='info-row'>
                    <h2>Mis clases</h2>
                    <p>{profe.Clases}</p>
                  </div><br></br>
                  <h2>Mis redes sociales</h2><br></br>
                  <a href="https://facebook.com"><img src='./img/facebook-icon.png' style={{height:'50px', marginLeft:'5px'}}></img></a>
                  <a href="https://instagram.com"><img src='./img/instagram-icon.png' style={{height:'50px', marginLeft:'5px'}}></img></a>
                  <a href="https://gmail.com"><img src='./img/gmail-icon.png' style={{height:'50px', marginLeft:'5px'}}></img></a>
                </div>
              </div>
              <div className='profe-img'>
                <img src={profe.Img_url}></img>
              </div>
          </div>
            ))}
    </div>
  )
}
