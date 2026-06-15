import { Routes } from '@angular/router';
import { SocioList } from './components/socio-list/socio-list';
import { SocioForm } from './components/socio-form/socio-form';
import { TransaccionList } from './components/transaccion-list/transaccion-list';
import { TransaccionForm } from './components/transaccion-form/transaccion-form';
import { PublicacionList } from './components/publicacion-list/publicacion-list';
import { PublicacionForm } from './components/publicacion-form/publicacion-form';
import { EmpleadoForm } from './components/empleado-form/empleado-form';


export const routes: Routes = [
  { path: 'socios', component: SocioList },
  { path: 'socio-form/:id', component: SocioForm }, 
  { path: 'transacciones', component: TransaccionList },
  { path: 'transaccion-form', component: TransaccionForm },
  { path: 'transaccion-form/:id', component: TransaccionForm },
  { path: 'publicaciones', component: PublicacionList },
  { path: 'publicacion-form/:id', component: PublicacionForm },
  { path: 'empleado-form', component: EmpleadoForm },
  { path: '', redirectTo: '/socios', pathMatch: 'full' }
];