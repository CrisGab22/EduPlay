import { Routes as AngularRoutes }  from '@angular/router';
import { roleGuard } from './guards/auth-guard';
import LoginComponent from './pages/login/login';
import HomeComponent from './pages/home/home';
import UnauthorizedComponent from './pages/unauthorized/unauthorized';
import { Routes } from './types/enums/Routes';
import { AboutComponent } from './pages/about/about';

export const routes: AngularRoutes = [
  {
    path: Routes.Login, 
    component: LoginComponent,
  },
  {
    path: Routes.About, 
    component: AboutComponent
  },
  {
    path: Routes.Unauthorized, 
    component: UnauthorizedComponent
  },
  {
    path: Routes.Home, 
    component: HomeComponent, 
    canActivate: [roleGuard]
  },
  {
    //Ruta por defecto al iniciar la app, redirige a login
    //Si está autenticado, el guard redirige a home
    path: '**', 
    redirectTo: Routes.Login
  }
];