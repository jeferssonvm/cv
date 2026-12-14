import { useEffect } from 'react';

// Muestra con una transición los elementos con clase "reveal" la primera vez que entran en pantalla.
// Si el usuario pidió reducir el movimiento en su sistema, se muestran de una vez.
export default function useReveal() {
  useEffect(() => {
    const elementos = document.querySelectorAll('.reveal');
    const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducirMovimiento || !('IntersectionObserver' in window)) {
      elementos.forEach(el => el.classList.add('is-visible'));
      return;
    }

    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('is-visible');
          observador.unobserve(entrada.target); // Solo se anima una vez
        }
      });
    }, { threshold: 0.15 });

    elementos.forEach(el => observador.observe(el));
    return () => observador.disconnect();
  }, []);
}
