import { Component, inject, computed } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { UserRole } from '../../types/enums/UserRole';
import { Routes } from '../../types/enums/Routes';

interface MenuItem {
  label: string; 
  title: string;
  description: string;
  route: Routes;
}

interface MenuSection {
  label: string;
  items: MenuItem[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export default class HomeComponent {
  constructor(
    protected readonly _authService: AuthService,
    private readonly _router: Router
  ) {}


  readonly menuSections = computed<MenuSection[]>(() => {
    switch (this._authService.currentUser()?.role) {
      case UserRole.Student: return [
        {
          label: 'Aprender',
          items: [
            { label: 'Lecciones', title: 'Mis lecciones', 
              description: 'Letras, números, colores', route: Routes.Content },
            { label: 'Actividades', title: 'Actividades',   description: 'Juegos interactivos',      route: Routes.Activities },
          ]
        },
        {
          label: 'Mi progreso',
          items: [
            { label: 'Progreso', title: 'Mi progreso', description: 'Niveles completados', route: Routes.Progress },
            { label: 'Logros', title: 'Mis logros',  description: 'Medallas y puntos',   route: Routes.Achievements },
          ]
        },
      ];
      case UserRole.Parent: return [
        {
          label: 'Mi hijo',
          items: [
            { label: 'Perfil', title: 'Perfil del niño', description: 'Gestionar información',  route: Routes.ChildProfile },
            { label: 'Progreso', title: 'Ver progreso',    description: 'Niveles y porcentajes',  route: Routes.Progress },
          ]
        },
        {
          label: 'Reportes',
          items: [
            { label: 'Reportes',   title: 'Reportes',   description: 'Resumen de avances',    route: Routes.Reports },
            { label: 'Lecciones',  title: 'Lecciones',  description: 'Contenido disponible',  route: Routes.Content },
          ]
        },
      ];
      case UserRole.Admin: return [
        {
          label: 'Gestión',
          items: [
            { label: 'Usuarios', title: 'Registrar usuarios', description: 'Padres y docentes',       route: Routes.Users },
            { label: 'Aulas', title: 'Aulas virtuales',     description: 'Crear y gestionar aulas',  route: Routes.Rooms },
          ]
        },
        {
          label: 'Contenido',
          items: [
            { label: 'Contenido', title: 'Contenido educativo', description: 'Lecciones y materiales',   route: Routes.Content },
            { label: 'Actividades', title: 'Actividades',         description: 'Juegos y ejercicios',      route: Routes.Activities },
          ]
        },
      ];

      default: return [];
    }
  });

  navigate(route: Routes) {
    this._router.navigate([route]);
  }
}