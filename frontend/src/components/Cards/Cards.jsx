import React from 'react'
import { FaGithubSquare } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import './Card.css';

// Proyectos terminados o publicados (datos tomados de proyectos/proyectos.json)
const proyectos = [
  {
    "name": "Supply Chain Logistics",
    "tags": ["Power BI", "SQL", "Python"],
    "description": "Análisis de una empresa de logística internacional con Python, SQL y Power BI: retrasos, costos y satisfacción del cliente.",
    "link_img": "/img/proyectos/supply-chain-logistics.png",
    "link_github": "https://github.com/jeferssonvm/Supply-Chain-Logistics",
    "link_demo": "https://github.com/jeferssonvm/Supply-Chain-Logistics/releases/tag/v1.0",
    "category": "Datos",
    "is_visible": true
  },
  {
    "name": "Credit Card Fraud Detection",
    "tags": ["Python", "XGBoost", "scikit-learn"],
    "description": "Modelo XGBoost para detectar fraudes en tarjetas de crédito con desbalance extremo (0.17 % de fraudes).",
    "link_img": "/img/proyectos/credit-card-fraud.png",
    "link_github": "https://github.com/jeferssonvm/Credit_Card_Fraud_Detection",
    "link_demo": "",
    "category": "Machine Learning",
    "is_visible": true
  },
  {
    "name": "Triaje de correos con IA",
    "tags": ["n8n", "Gemini", "Agentes IA"],
    "description": "Flujo en n8n que lee cada correo y su PDF adjunto, lo clasifica por área y responde solo; 97.5 % de acierto en 40 correos de prueba.",
    "link_img": "/img/proyectos/triaje-correos-n8n.png",
    "img_position": "center",
    "link_github": "https://github.com/jeferssonvm/sistema-triaje--correos-procesamiento-agentesia",
    "link_demo": "",
    "category": "Automatización",
    "is_visible": true
  },
  {
    "name": "CV en React",
    "tags": ["React", "Vite"],
    "description": "Este mismo sitio: hoja de vida web en React y Vite.",
    "link_img": "/img/proyectos/cv-react.jpg",
    "link_github": "https://github.com/jeferssonvm/cv",
    "link_demo": "",
    "category": "Web",
    "is_visible": true
  },
  {
    "name": "Lista de tareas",
    "tags": ["React", "JavaScript"],
    "description": "Aplicación de tareas en React con fechas de vencimiento, filtros y colores según la urgencia.",
    "link_img": "/img/proyectos/lista-tareas.jpg",
    "link_github": "https://github.com/jeferssonvm/my-to-do-list",
    "link_demo": "",
    "category": "Web",
    "is_visible": true
  },
  {
    "name": "Calculadora web",
    "tags": ["JavaScript", "SASS", "Pug"],
    "description": "Calculadora con operaciones básicas y tres temas de color, hecha con JavaScript, Pug y SASS.",
    "link_img": "/img/proyectos/calculadora.jpg",
    "link_github": "https://github.com/jeferssonvm/calculadora",
    "link_demo": "",
    "category": "Web",
    "is_visible": true
  }
]


export default function Cards() {
const listcard = proyectos.filter(project => project.is_visible).map((project, i) => {
  return (
    <section className='card reveal' key={project.name} style={{ '--delay': `${(i % 3) * 80}ms` }}>
        <picture className='card--img'>
            <img src={project.link_img} alt={project.name} loading="lazy" style={{ objectPosition: project.img_position || 'top' }} />
        </picture>
        <div className='card--body'>
          <h3 className='card--title'>{project.name}</h3>
          <p className='card--description'>{project.description}</p>
          <ul className='card--tags'>
            {project.tags.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
        </div>
        <div className='card--links'>
            <a href={project.link_github} target="_blank" rel="noreferrer" title="Ver en GitHub"><FaGithubSquare /></a>
            {project.link_demo && (
              <a href={project.link_demo} target="_blank" rel="noreferrer" title="Ver resultado"><FaEye /></a>
            )}
        </div>
    </section>
  );
});
  return (
    <>
      {listcard}
    </>
  )
}
