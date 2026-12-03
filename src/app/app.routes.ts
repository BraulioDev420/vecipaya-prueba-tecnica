
import { Routes } from '@angular/router';

import { GestionProductos } from './features/productos/pages/gestion-productos/gestion-productos';
import { GestionPedidos } from './features/pedidos/pages/gestion-pedidos/gestion-pedidos';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'productos',
    pathMatch: 'full'
  },
  {
    path: 'productos',
    component: GestionProductos
  },
  {
    path: 'pedidos',
    component: GestionPedidos
  }
];
