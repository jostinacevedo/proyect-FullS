import { Routes } from '@angular/router';
import { ProductoListaComponent } from './components/producto-lista/producto-lista';
import { ProductoFormComponent } from './components/producto-form/producto-form';

export const routes: Routes = [
  { path: '', component: ProductoListaComponent },
  { path: 'nuevo', component: ProductoFormComponent },
  { path: 'editar/:id', component: ProductoFormComponent },
  { path: '**', redirectTo: '' } // Redirección por si escriben cualquier otra ruta
];