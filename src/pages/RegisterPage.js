import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import '../register-page.css'

export const RegisterPage = () => {

  const [inputs, setInputs] = useState({})
  const handleChange = (event) => { 
    const name = event.target.name;
    const value = event.target.value;
    setInputs(values => ({...values, [name]: value}));
  }
  const navigate = useNavigate();  
  const handleSubmit = (event) =>{
    event.preventDefault();
    console.log(inputs);
    

    const mensaje = document.getElementById('errorcontra')
    const mensaje2 = document.getElementById('campos-vacios')

    if(inputs.nombre === null || inputs.mail == null || inputs.contrasena === null || inputs.confirmcontra === null){
        mensaje2.style.display='block';
        mensaje.style.display='none';
    }else{
        if(inputs.contrasena != inputs.confirmcontra){
            mensaje.style.display='block'
            mensaje2.style.display='none'
        }else{
            axios.post('http://localhost:80/api/user', inputs).then(function(response){
                console.log(response.data);
                navigate('/homepage')
            });
        }
    }
  }

  return (
    <div className='RegisterP'>
        <div className='content-register'>

            <div className='register-form'>
                <br></br>
                <h1 style={{fontSize:'28px'}}> Registrate ahora y comienza a disfrutar del baile </h1>
                <h2 style={{fontSize:'20px'}}>Crea tu cuenta para disfrutar de todo lo que tenemos para ti</h2>
                <form id='register-form' onSubmit={handleSubmit} style={{marginLeft:'80px'}}>
                    <label htmlFor='Nombre' className='label-input'>Nombre Completo</label><br></br>
                    <input type='text' placeholder='Ingresa tu Nombre' id='nombre' name='nombre' className='input-text' onChange={handleChange}></input><br></br>
                    <label htmlFor="Mail" className='label-input'>Email</label><br></br>
                    <input type='mail' placeholder='Ingresa tu Email' id='mail' name='mail' className='input-text' onChange={handleChange}></input>
                    <br></br>
                    <label htmlFor="Contraseña" className='label-input'>Contraseña</label><br></br>
                    <input type='password' placeholder='Ingresa tu Contraseña' id='contrasena' name='contrasena' className='input-text' onChange={handleChange}></input>
                    <br></br>
                    <label htmlFor="Confirm" className='label-input'>Confirma Tu Contraseña</label><br></br>
                    <input type='password' placeholder='Ingresa tu Contraseña de Nuevo' id='confirmcontra' name='confirmcontra' className='input-text' onChange={handleChange}></input>
                    <br></br>
                    <div className="checkbox-container" style={{display:'flex', alignItems:'center', gap:'2px'}}>
                        <input type="checkbox" id="terminos" style={{width:'20px'}} />
                        <a style={{fontWeight:'200', fontSize:'16px', fontFamily:"'Roboto',sans-serif", textDecoration:'underline'}} href='/homepage'> Acepto los términos y condiciones</a>
                    </div>
                    <p className='oculto' id='errorcontra' style={{color:'red', fontSize:'16px', fontFamily:"'Roboto', sans-serif", fontWeight:'400', fontStyle:'italic'}}>Las contraseñas no coinciden</p>
                    <p style={{display:'none',color:'red', fontSize:'16px', fontFamily:"'Roboto', sans-serif", fontWeight:'400', fontStyle:'italic'}} id='campos-vacios' >Necesitas llenar todos los campos</p>
                    <div style={{marginLeft:'10%'}}>
                        <input type='submit' value="Registrar" id='registrar' className='input-button'></input>
                    </div>
                    <p style={{fontSize:'20px', fontFamily:"'Roboto', sans-serif", fontWeight:'400', marginLeft:'25%'}}>O registrate con:</p>
                </form>
                
                <div id='opciones-registro' style={{marginBottom:'40px'}}>
                    <div id='FB-register' style={{position:'relative'}}>
                        <img src='./img/facebook-icon-blanco.png' style={{height:'20px', position:'absolute', top:'12px', left:'10px'}}></img>
                        <p style={{marginLeft:'20px', marginTop:'10px'}}>Continua con Facebook</p>
                    </div>
                    <div id='G-register' style={{position:'relative'}}>
                        <img src='./img/google-icon.png' style={{height:'20px', position:'absolute', top:'12px', left:'10px'}}></img><p style={{marginLeft:'20px', marginTop:'10px'}}>Continua con Google</p>
                    </div>
                </div>
            </div>
            <div className='register-img'>
                <img src='./img/Herosectionbg.jpg'></img>
            </div>
        </div>
    </div>
  )
}
