import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useState, useEffect } from 'react';
import axios from 'axios';

// const equipos = [
//   {nombre: 'Gallos Crew', estilo: 'Urbano / Hip Hop', nivel: 'Avanzado', tipo_compe:'Competencias Nacionales', logo:'./img/logocrew2.png', fondo:'/img/equipocompe1.jpg'},
//   {nombre: "Chick 'N Group", estilo: 'Contemporaneo', nivel: 'Avanzado', tipo_compe:'Competencias Locales', logo:'./img/logocrew1.png', fondo:'/img/equipocompe.jpg'}
// ]

export const EquiposCompetencia = () => {

  const [equipos, setEquipos] = useState([]);
  const [loading, setLoading] = useState([]);

  useEffect(()=>{
    axios.get('http://localhost:80/api/equipos').then(function(response){
      setEquipos(response.data.equipos);
      setLoading(false);
    });
  },[])

  return (
    <div style={{marginTop: '5%'}}>
      <container className="cont-card">

        {equipos.map((equipo,i) => (
          <Card className='equipos-card' key={i} style={{marginTop:'2%', backgroundImage: `url(${equipo.ImgFondo_url})`}}>
            <Card.Body>
                <Card.Title>{equipo.Nombre}</Card.Title>
                <Card.Img variant="top" src={equipo.Logo_url} className='img-card'/>
                <Card.Text className='card-text'>
                Estilo: {equipo.Estilo} <br></br>
                Nivel: {equipo.Nivel}<br></br>
                {equipo.Tipo_Competencia}<br></br>
                </Card.Text>
                <Button variant="primary" className='boton-card'>Conocer Equipo</Button>
            </Card.Body>
          </Card>
        ))}
      </container>
    </div>
  )
}
