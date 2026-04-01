import React, { useState } from 'react'
import '../loginpage.css'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

export const LoginPage = () => {

    const [inputs, setInputs] = useState({})
    const handleChange = (event) => { 
        const name = event.target.name;
        const value = event.target.value;
        setInputs(values => ({...values, [name]: value}));
    }
    const navigate = useNavigate();  
    function getUser(){
        
    }
    const handleSubmit = (event) =>{
    event.preventDefault();
    console.log(inputs);
    axios.get('http://localhost:80/api/user', {params : inputs}).then(function(response){
        if(response.data.status === 1){
            console.log('Bienvenido ', response.data.usuario.Nombre);
            navigate('/homepage');
        }else{
            const error = document.getElementById('data-error')
            error.style.display='block'
            console.log(response.data.message)
            console.log('El correo o la contraseña son incorrectos')
        }
            
    })
    }

  return (

   
    <div className='loginP'>
        <div className='content-login'>

            <div className='login-form-grid'>
                <div className='login-img'>
                    <img src='./img/Herosectionbg.jpg'></img>
                </div>
                <div className='info-login'>
                    <br></br>
                    <h1 style={{fontSize:'36px'}}> Bienvenido de Regreso </h1>
                    <h2 style={{fontSize:'20px'}}>Por favor ingresa los datos de tu cuenta para continuar</h2>
                    <form id='register-form' onSubmit={handleSubmit}>
                        <label htmlFor='Correo'>Correo</label><br></br>
                        <input type='text' placeholder='Ingresa tu Correo' id='correo' name='correo' className='input-text' onChange={handleChange}></input><br></br>
                        <label htmlFor="Contraseña">Contraseña</label><br></br>
                        <input type='password' placeholder='Ingresa tu Contraseña' id='contrasena' name='contrasena' className='input-text' onChange={handleChange}></input>
                        <br></br>
                        <p style={{textDecoration:'underline', fontStyle:'italic'}}>¿Olvidaste tu contraseña?</p>
                        <br></br>
                        
                        <p style={{display:'none', color:'red', fontFamily:"'Poppins', sans-serif", fontSize:'14px', fontWeight:'400', textAlign:'left'}} id='data-error'> Tu correo o contraseña estan incorrectos, por favor intenta de nuevo</p>

                        
                        
                        <div className='cont-boton'>
                            <input type='submit' value="Iniciar Sesion" id='registrar' className='input-button'></input>
                        </div>
                        
                    </form>
                    <br></br>
                    <a href='/register'><p style={{textDecoration:'underline'}}>¿No tienes una cuenta aun? Registrate</p></a>
                </div>
                
            </div>
            
        </div>
    </div>
  )
}
