import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ContactMethod {
  title: string;
  description: string;
  display: string;
  link: string;
}

interface SocialLink {
  name: string;
  icon: string;
  link: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class ContactComponent {
  
  contactMethods = {
    whatsapp: {
      title: 'WhatsApp',
      description: 'La forma más rápida de contactarme. Respondo mensajes en tiempo real.',
      display: '+57 315 645 7597',
      link: 'https://wa.me/573156457597'
    },
    email: {
      title: 'Email',
      description: 'Escríbeme para consultas profesionales o propuestas de colaboración.',
      display: 'martinezesquiveljuanfelipe@gmail.com',
      link: 'martinezesquiveljuanfelipe@gmail.com' 
    },
    github: {
      title: 'GitHub',
      description: 'Revisa mis repositorios y proyectos de código abierto.',
      display: '@juanfezz19',
      link: 'https://github.com/juanfezz19' 
    },
    linkedin: {
      title: 'LinkedIn',
      description: 'Conectemos profesionalmente y mantengámonos en contacto.',
      display: 'Juan Martinez',
      link: 'https://www.linkedin.com/in/juan-martinez19/' 
    }
  };

  socialLinks: SocialLink[] = [
    {
      name: 'Twitter',
      icon: 'fab fa-twitter',
      link: 'https://twitter.com/tuUsuario' // Cambia por tu usuario
    },
    {
      name: 'Instagram',
      icon: 'fab fa-instagram',
      link: 'https://instagram.com/tuUsuario' // Cambia por tu usuario
    },
    {
      name: 'Discord',
      icon: 'fab fa-discord',
      link: 'https://discord.com/users/tuID' // Cambia por tu ID o servidor
    },
    {
      name: 'Telegram',
      icon: 'fab fa-telegram',
      link: 'https://t.me/tuUsuario' // Cambia por tu usuario
    }
  ];

  constructor() {}
}