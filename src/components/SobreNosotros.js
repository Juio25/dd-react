import React from 'react'
import '../SobreNosotros.css'

export const SobreNosotros = () => {
  return (
    <div>
        {/* ══ HERO ══════════════════════════════════════ */}
      <section className="sn-hero">
        <div className="sn-hero__bg"></div>
        <div className="sn-hero__content">
          <p className="sn-hero__eyebrow">● Nuestra historia</p>
          <h1 className="sn-hero__title">
            Somos<br /><span>D&D</span>
          </h1>
          <p className="sn-hero__desc">
            Nacimos de la pasión por el movimiento y la necesidad de un espacio donde
            cualquier persona —sin importar su nivel— pudiera descubrir, aprender y vivir la danza
            de verdad. Aquí el baile no es solo una actividad: es identidad.
          </p>
        </div>
      </section>

      {/* ══ STATS ══════════════════════════════════════ */}
      <div className="sn-stats">
        <div className="sn-stats__item">
          <span className="sn-stats__num">8+</span>
          <span className="sn-stats__label">Años de historia</span>
        </div>
        <div className="sn-stats__item">
          <span className="sn-stats__num">1200+</span>
          <span className="sn-stats__label">Alumnos formados</span>
        </div>
        <div className="sn-stats__item">
          <span className="sn-stats__num">15</span>
          <span className="sn-stats__label">Profesores expertos</span>
        </div>
        <div className="sn-stats__item">
          <span className="sn-stats__num">30+</span>
          <span className="sn-stats__label">Competencias ganadas</span>
        </div>
      </div>
    </div>
  )
}
