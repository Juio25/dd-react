import React from 'react'
import { Container } from 'react-bootstrap'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';


export const Ubicacion = () => {
  return (
    <div style={{marginTop:'5%'}}>
        <Container>
            <Row className='ubi'>
                <Col><img src='/img/ubicacion.png'></img></Col>
                <Col><img src='/img/ubicacionmapa.png'></img></Col>
            </Row>
            
        </Container>
    </div>
  )
}
