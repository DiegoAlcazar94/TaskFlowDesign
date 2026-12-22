import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Estadisticas } from './pages/estadisticas/estadisticas';
import { Configuracion } from './pages/configuracion/configuracion';
import { AcercaDe } from './pages/acerca-de/acerca-de';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'TaskFlow - Inicio' },
  { path: 'estadisticas', component: Estadisticas, title: 'TaskFlow - Estadísticas' },
  { path: 'configuracion', component: Configuracion, title: 'TaskFlow - Configuración' },
  { path: 'acerca-de', component: AcercaDe, title: 'TaskFlow - Acerca de' },
  { path: '**', redirectTo: '' },
];
