import React from 'react'
import '../../styles/reset.css'
import './Greeting.css'
import '../../styles/buttons.css'
export default function Greeting() {
  return (
    <section className='greeting'>
            <div className='greeting__text'>
              <p className='greeting__hello'>Hola, soy</p>
              <h1 className='greeting__name'>Jefersson Velásquez</h1>
              <p className='greeting__role'>Data Analyst · Power BI · Python · SQL</p>
              <p className='greeting__summary'>Ingeniero Electrónico y Especialista en Inteligencia Artificial.</p>
            </div>
            <section className="button-container greeting__links">
              <button>
                <span className="text"><a href="/hoja-de-vida.pdf" target="_blank" rel="noreferrer">Hoja de vida</a></span>
                <span className="line -right"></span>
                <span className="line -top"></span>
                <span className="line -left"></span>
                <span className="line -bottom"></span>
              </button>
            </section>

        <picture className='greeting__img'>
            <img src="/img/foto-perfil.png" alt="Foto Personal" loading="lazy"/>
        </picture>
    </section>
  )
}

