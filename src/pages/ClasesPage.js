import React from 'react'
import { barranavegacion as Barranavegacion } from '../components/barranavegacion';
import { useParams } from "react-router-dom";
import { useState, useEffect } from 'react';
import axios from 'axios';

export const ClasesPage = () => {
    const { id } = useParams();
    console.log("El id de la clase es: ",id)

    const [clases_info, setClases_info] = useState([]);
      
    
      useEffect(() => {
        axios.get('http://localhost:80/api/clase_info', {params : { id: id }}).then(function(response) {
            setClases_info(response.data.clases_info);
            console.log("Clases activas",response.data);
          });
      }, [id]);
  return (
    <div style={{position:'relative', overflow:'hidden'}}>
        <Barranavegacion /> 
        {clases_info?.map((info,i)=>(
            <div className='info' key={i}>
                <div className='Banner-clases' style={{backgroundImage: `url(${info.Imagen_url})`}}>
                <div className='content-banner'>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <h1>{info.Nombre}</h1>
                    <p>{info.Descipcion_corta}</p>
                    <button> Reserva clase muestra </button>
                    <button>Inscribirme</button>
                </div>
            </div>
            <div className='desc-clases'>
                <div className='queaprende'>
                    <h1 style={{marginLeft:'40px', marginTop:'20px'}}>¿Qué aprenderas?</h1>
                    <p style={{marginLeft:'80px', whiteSpace: 'pre-line'}}>
                        {info.Aprendizajes}
                    </p>
                </div>
                <div>
                    <div className='estilo-card' style={{position:'relative'}}>
                        <h1 style={{marginLeft:'10px', marginTop:'5px'}}>Estilo</h1>
                        <p style={{marginLeft:'15px'}}>{info.Estilo}</p>
                        <img src='./img/baile-icon.png' className='icon-card' style={{position:'absolute', top:'20px', right: '20px'}}></img>
                    </div>
                    <div className='cards-desc'>
                        <div>
                            <div className='card-sec' style={{height:'300px'}}>
                                <h1 style={{marginLeft:'10px', marginTop:'5px'}}>Horarios</h1>
                                <p style={{marginLeft:'15px', whiteSpace:'pre-line'}}>
                                    {info.Horarios}
                                </p>
                                <img src='./img/clases/calendario-icon.png' className='icon-card'></img>
                            </div>
                            <div className='card-sec' style={{height:'100px'}}>
                                <h1 style={{marginLeft:'10px',marginTop:'5px'}}>Nivel</h1>
                                <p style={{marginLeft:'15px'}}>{info.Nivel}</p>
                                <img src='./img/clases/nivel-icon.png' className='icon-card'></img>
                            </div>
                        </div>
                        <div className='card-sec'>
                            <img src='./img/clases/profesor-icon.png' className='icon-card'></img>
                            <h1 style={{marginLeft:'10px', marginTop:'5px'}}>Instructor</h1>
                            <p style={{marginLeft:'15px'}}> {info.Coreografo}</p>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            
        ))}
        
            <div className='videos-muestra' style={{position:'relative', overflow:'hidden'}}>
            <h1>Videos de Muestra</h1>
            <div className="parent">
                <div className="div1" style={{backgroundImage:"url('../img/clases/video_muestra/video-muestra2.jpg')"}}>1</div>
                <div className="div6" style={{backgroundImage:"url('../img/clases/video_muestra/video-muestra1.jpg')"}}>2</div>
                <div className="div7" style={{backgroundImage:"url('../img/clases/video_muestra/video-muestra3.jpg')"}}>3</div>
                <div className="div8" style={{backgroundImage:"url('../img/clases/video_muestra/video-muestra4.jpg')"}}>4</div>
                <div className="div9" style={{backgroundImage:"url('../img/clases/video_muestra/video-muestra5.jpg')"}}>5</div>
            </div>
        </div>
    </div>
  )
}
