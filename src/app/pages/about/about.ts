// about.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class AboutComponent {
  
  technologies = [
    'Angular',
    'TypeScript',
    'Tailwind CSS',
    'Flowbite',
    'Node.js',
    'Python',
    'Java',
    'Supabase',
    'MongoDB',
    'HTML & CSS'
  ];

  skills = [
    {
      category: 'Frontend',
      items: ['Angular', 'React', 'TypeScript', 'Tailwind CSS', 'Responsive Design']
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Python', 'Java', 'REST APIs', 'Database Design']
    },
    {
      category: 'Tools & Others',
      items: ['Git', 'VS Code', 'Figma', 'Agile/Scrum', 'Problem Solving']
    }
  ];

  constructor(private router: Router) {}

  navigateToContact(): void {
    this.router.navigate(['/contacto']);
  }

  navigateToProjects(): void {
    this.router.navigate(['/proyectos']);
  }
}