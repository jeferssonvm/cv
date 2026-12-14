import React from 'react'
import { FaPython, FaJsSquare, FaCss3Alt, FaReact } from 'react-icons/fa';
import { FaGitAlt } from 'react-icons/fa6';
import { BsFiletypeSql } from 'react-icons/bs';
import { RiFileExcel2Line } from 'react-icons/ri';
import { SiPandas, SiNumpy, SiScikitlearn, SiJupyter, SiN8N } from 'react-icons/si';
import { TbChartBar } from 'react-icons/tb';
import { TiHtml5 } from "react-icons/ti";

import './Skills.css';

// Cada grupo lleva sus herramientas; el nombre se muestra debajo del ícono
const grupos = [
  {
    titulo: 'Análisis de datos e IA',
    skills: [
      { nombre: 'Python', Icono: FaPython, clase: 'python' },
      { nombre: 'SQL', Icono: BsFiletypeSql, clase: 'sql' },
      { nombre: 'Power BI', Icono: TbChartBar, clase: 'powerbi' },
      { nombre: 'Excel', Icono: RiFileExcel2Line, clase: 'excel' },
      { nombre: 'pandas', Icono: SiPandas, clase: 'pandas' },
      { nombre: 'NumPy', Icono: SiNumpy, clase: 'numpy' },
      { nombre: 'scikit-learn', Icono: SiScikitlearn, clase: 'scikit' },
      { nombre: 'Jupyter', Icono: SiJupyter, clase: 'jupyter' },
      { nombre: 'n8n', Icono: SiN8N, clase: 'n8n' },
    ],
  },
  {
    titulo: 'Desarrollo web',
    skills: [
      { nombre: 'JavaScript', Icono: FaJsSquare, clase: 'javascript' },
      { nombre: 'React', Icono: FaReact, clase: 'react' },
      { nombre: 'HTML', Icono: TiHtml5, clase: 'html' },
      { nombre: 'CSS', Icono: FaCss3Alt, clase: 'css' },
      { nombre: 'Git', Icono: FaGitAlt, clase: 'git' },
    ],
  },
];

export default function Skills() {
  return (
    <section className="skills" id='skills'>
      <h2 className="skills__section-title reveal">Skills</h2>

      {grupos.map(grupo => (
        <section className="skills__group reveal" key={grupo.titulo}>
          <h3 className="skills__group-title">{grupo.titulo}</h3>
          <ul className="skills__icons">
            {grupo.skills.map(skill => (
              <li className={`skill icon ${skill.clase}`} key={skill.nombre}>
                <skill.Icono aria-hidden="true" />
                <span className="skill__name">{skill.nombre}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
