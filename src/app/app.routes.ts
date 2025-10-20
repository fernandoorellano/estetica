import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { Contacto } from './paginas/contacto/contacto';
import { Reserva } from './paginas/reserva/reserva';

export const routes: Routes = [
    {path: "",  redirectTo: "inicio", pathMatch: "full"},
    {path: "inicio", component: Inicio},
    {path: "contacto", component: Contacto},
    {path: "reserva", component: Reserva}
];
