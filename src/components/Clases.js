import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useState, useEffect } from 'react';
import axios from 'axios';

// const clases = [
//   {nombre: "K-POP" , Nivel: "Principiante", color: "#6A4C93"},
//   {nombre: "URBANO" , Nivel: "Principiante", color: "#7A1E2E"},
//   {nombre: "ELECTRO" , Nivel: "Principiante", color: "#1F4E79"},
//   {nombre: "REGGAETON" , Nivel: "Principiante", color: "#8A9A2A"},
//   {nombre: "JAZZ" , Nivel: "Principiante", color: "#8A9A2A"},
//   {nombre: "RUTINA COREOGRAFICA" , Nivel: "Principiante", color: "#1F5F4A"}
// ]

export const Clases = () => {
  
  const [clases, setClases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:80/api/clases').then(function(response) {
        setClases(response.data.clases);
        setLoading(false);
        console.log("Clases activas",response.data);
      });
  }, []);

  if (loading) return <p>Cargando...</p>;
  return (
    <div className='clases-div' style={{marginTop:'5%'}}>
      {clases?.map((clase,i) => (
        <a href={`/clases/${clase.ID_Clase}`} key={i}>
        <Card style={{ width: '40rem', backgroundColor: clase.Color, height: '8rem', marginTop:'10px', borderRadius:'20px'}}>
        {/* <Card.Img variant="top" src="holder.js/100px180" /> */}
        <Card.Body>
            <Card.Title style={{color:'white', fontFamily:"'Poppins', sans-serif", fontWeight: '600', fontStyle:'normal', textDecoration:'none'}}>{clase.Nombre}</Card.Title>
            <Card.Text style={{color: 'white'}}>
            {clase.Nivel}
            </Card.Text>
            {/* <Button style={{opacity:'0'}}>Go somewhere</Button> */}
        </Card.Body>
        </Card>
        </a>
      ))}
    </div>
  )
}
