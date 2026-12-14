import React, { useEffect, useState } from 'react'
import './NavHeader.css';

const secciones = [
  { id: 'aboutMe', texto: 'Sobre mí' },
  { id: 'skills', texto: 'Skills' },
  { id: 'projects', texto: 'Proyectos' },
  { id: 'contact', texto: 'Contacto' },
];

export default function NavHeader({ onNavigate }) {
  const [activa, setActiva] = useState('');

  // Marca en el menú la sección que está en pantalla
  useEffect(() => {
    let pendiente = false;
    const revisar = () => {
      pendiente = false;
      const alFinal = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (alFinal) {
        setActiva('contact'); // El pie de página nunca llega a la mitad de la pantalla
        return;
      }
      let actual = '';
      for (const { id } of secciones) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) actual = id;
      }
      setActiva(actual);
    };
    const alHacerScroll = () => {
      if (!pendiente) {
        pendiente = true;
        requestAnimationFrame(revisar);
      }
    };
    revisar();
    window.addEventListener('scroll', alHacerScroll, { passive: true });
    return () => window.removeEventListener('scroll', alHacerScroll);
  }, []);

  return (
    <nav className='nav-header'>
      <ul>
        {secciones.map(({ id, texto }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={activa === id ? 'is-active' : undefined}
              aria-current={activa === id ? 'true' : undefined}
              onClick={onNavigate}
            >
              {texto}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
