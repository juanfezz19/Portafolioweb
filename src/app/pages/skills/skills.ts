import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  level: number;
  icon: string;
  delay: number;
}

interface SoftSkill {
  name: string;
  description: string;
  icon: string;
  delay: number;
}

interface Tool {
  name: string;
  icon: string;
  delay: number;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrls: ['./skills.css']
})
export class SkillsComponent {
  
  technicalSkills: Skill[] = [
    {
      name: 'HTML & CSS',
      level: 95,
      icon: 'fab fa-html5',
      delay: 0
    },
    {
      name: 'JavaScript',
      level: 90,
      icon: 'fab fa-js',
      delay: 100
    },
    {
      name: 'TypeScript',
      level: 88,
      icon: 'fab fa-js-square',
      delay: 200
    },
    {
      name: 'Angular',
      level: 85,
      icon: 'fab fa-angular',
      delay: 300
    },
    {
      name: 'React',
      level: 80,
      icon: 'fab fa-react',
      delay: 400
    },
    {
      name: 'Node.js',
      level: 75,
      icon: 'fab fa-node-js',
      delay: 500
    },
    {
      name: 'Git & GitHub',
      level: 90,
      icon: 'fab fa-git-alt',
      delay: 600
    },
    {
      name: 'Responsive Design',
      level: 95,
      icon: 'fas fa-mobile-alt',
      delay: 700
    }
  ];

  softSkills: SoftSkill[] = [
    {
      name: 'Proactividad',
      description: 'Siempre busco anticiparme a los problemas y tomar la iniciativa en cada proyecto.',
      icon: 'fas fa-rocket',
      delay: 0
    },
    {
      name: 'Orientación al Éxito',
      description: 'Comprometido con dar el 101% en cada tarea, superando expectativas constantemente.',
      icon: 'fas fa-trophy',
      delay: 100
    },
    {
      name: 'Adaptabilidad',
      description: 'Capacidad para aprender rápidamente nuevas tecnologías y adaptarme a diferentes entornos.',
      icon: 'fas fa-sync-alt',
      delay: 200
    },
    {
      name: 'Trabajo en Equipo',
      description: 'Excelente comunicación y colaboración con equipos multidisciplinarios.',
      icon: 'fas fa-users',
      delay: 300
    },
    {
      name: 'Resolución de Problemas',
      description: 'Enfoque analítico para identificar y resolver desafíos técnicos de manera eficiente.',
      icon: 'fas fa-lightbulb',
      delay: 400
    },
    {
      name: 'Atención al Detalle',
      description: 'Perfeccionista en mi trabajo, asegurando calidad en cada línea de código.',
      icon: 'fas fa-search',
      delay: 500
    }
  ];

  tools: Tool[] = [
    { name: 'Visual Studio Code', icon: 'fas fa-code', delay: 0 },
    { name: 'Git', icon: 'fab fa-git-alt', delay: 50 },
    { name: 'npm', icon: 'fab fa-npm', delay: 100 },
    { name: 'Webpack', icon: 'fas fa-box', delay: 150 },
    { name: 'Sass', icon: 'fab fa-sass', delay: 200 },
    { name: 'Tailwind CSS', icon: 'fas fa-wind', delay: 250 },
    { name: 'Bootstrap', icon: 'fab fa-bootstrap', delay: 300 },
    { name: 'Figma', icon: 'fab fa-figma', delay: 350 },
    { name: 'Postman', icon: 'fas fa-paper-plane', delay: 400 },
    { name: 'Chrome DevTools', icon: 'fab fa-chrome', delay: 450 },
    { name: 'RESTful APIs', icon: 'fas fa-server', delay: 500 },
    { name: 'Responsive Design', icon: 'fas fa-mobile-alt', delay: 550 }
  ];

  constructor() {}
}