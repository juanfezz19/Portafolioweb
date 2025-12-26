import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  id: number;
  title: string;
  description: string;
  images: string[];
  technologies: string[];
  features: string[];
  demoUrl?: string;
  githubUrl?: string;
  delay: number;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class ProjectsComponent {
  
  currentImageIndex: { [key: number]: number } = {};

  projects: Project[] = [
    {
      id: 1,
      title: 'E-commerce Audiblux',
      description: 'Plataforma de e-commerce moderna y completamente funcional desarrollada con Angular, Tailwind CSS y TypeScript. Ofrece una experiencia de compra fluida y atractiva con un diseño responsive.',
      images: [
        'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop'
      ],
      technologies: ['Angular', 'TypeScript', 'Tailwind CSS', 'RxJS'],
      features: [
        'Catálogo de productos con sistema de filtrado avanzado',
        'Carrito de compras con gestión de cantidades',
        'Sistema de autenticación y registro de usuarios',
        'Diseño responsive optimizado para todos los dispositivos',
        'Integración con API REST para manejo de datos',
        'Animaciones suaves y transiciones modernas'
      ],
      demoUrl: '#',
      githubUrl: '#',
      delay: 0
    }
  ];

  constructor() {
    // Inicializar índices de imagen para cada proyecto
    this.projects.forEach(project => {
      this.currentImageIndex[project.id] = 0;
    });
  }

  nextImage(projectId: number): void {
    const project = this.projects.find(p => p.id === projectId);
    if (project && this.currentImageIndex[projectId] < project.images.length - 1) {
      this.currentImageIndex[projectId]++;
    }
  }

  previousImage(projectId: number): void {
    if (this.currentImageIndex[projectId] > 0) {
      this.currentImageIndex[projectId]--;
    }
  }

  goToImage(projectId: number, index: number): void {
    this.currentImageIndex[projectId] = index;
  }
}