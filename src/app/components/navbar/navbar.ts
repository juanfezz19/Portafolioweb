import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent {
  activeLink: string = 'Inicio';
  isMobileMenuOpen: boolean = false;
  
  navLinks = [
    { name: 'Inicio', route: '' },
    { name: 'Sobre mí', route: 'sobre-mi' },
    { name: 'Habilidades', route: 'habilidades' },
    { name: 'Proyectos', route: 'proyectos' },
    { name: 'Contacto', route: 'contacto' }
  ];

  constructor(private router: Router) {}

  setActiveLink(link: { name: string; route: string }): void {
    this.activeLink = link.name;
    this.router.navigate([link.route]);
    this.isMobileMenuOpen = false;
    
    // Scroll to top cuando cambias de página
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  getButtonClass(linkName: string): string {
    const baseClasses = 'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300';
    const activeClasses = 'text-white bg-slate-700/70';
    const inactiveClasses = 'text-slate-300 hover:text-white hover:bg-slate-700/50';
    
    return `${baseClasses} ${this.activeLink === linkName ? activeClasses : inactiveClasses}`;
  }

  getMobileButtonClass(linkName: string): string {
    const baseClasses = 'w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300';
    const activeClasses = 'text-white bg-slate-700/70';
    const inactiveClasses = 'text-slate-300 hover:text-white hover:bg-slate-700/50';
    
    return `${baseClasses} ${this.activeLink === linkName ? activeClasses : inactiveClasses}`;
  }
}