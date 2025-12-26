// home.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  
  services = [
    {
      icon: '🎨',
      title: 'Diseño Personalizado',
      description: 'Creo interfaces únicas adaptadas a tu marca y necesidades específicas.'
    },
    {
      icon: '⚡',
      title: 'Alto Rendimiento',
      description: 'Aplicaciones rápidas y optimizadas para la mejor experiencia del usuario.'
    },
    {
      icon: '📱',
      title: 'Diseño Responsive',
      description: 'Tu sitio se verá perfecto en cualquier dispositivo, desde móviles hasta desktop.'
    },
    {
      icon: '🔧',
      title: 'Totalmente Funcional',
      description: 'Desarrollo completo frontend y backend con las últimas tecnologías.'
    }
  ];

  projectExamples = [
    {
      title: 'E-commerce Moderno',
      description: 'Tienda online completa con carrito y pagos',
      image: '🛒',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Dashboard Analytics',
      description: 'Panel de control con gráficos interactivos',
      image: '📊',
      color: 'from-purple-500 to-pink-600'
    },
    {
      title: 'Landing Page',
      description: 'Páginas de aterrizaje que convierten visitantes',
      image: '🚀',
      color: 'from-green-500 to-teal-600'
    },
    {
      title: 'App Corporativa',
      description: 'Sistemas empresariales a medida',
      image: '💼',
      color: 'from-orange-500 to-red-600'
    }
  ];

  constructor(private router: Router) {}

  navigateToProjects(): void {
    this.router.navigate(['/proyectos']);
  }

  navigateToContact(): void {
    this.router.navigate(['/contacto']);
  }

  scrollToServices(): void {
    const element = document.getElementById('services-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}