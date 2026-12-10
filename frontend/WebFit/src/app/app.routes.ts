import { Routes } from '@angular/router';
import { Fooldal } from './components/fooldal/fooldal';
import { Bejelentkezes } from './components/bejelentkezes/bejelentkezes';
import { Kerdoiv } from './components/kerdoiv/kerdoiv';
import { Rendeleseim } from './components/rendeleseim/rendeleseim';
import { Csomagok } from './components/csomagok/csomagok';
import { Velemenyek } from './components/velemenyek/velemenyek';
import { Kosar } from './components/kosar/kosar';
import { Fizetes } from './components/fizetes/fizetes';

export const routes: Routes = [
    {path: "", component: Fooldal},
    {path: "bejelentkezes", component: Bejelentkezes},
    {path: "kerdoiv", component: Kerdoiv},
    {path: "rendeleseim", component: Rendeleseim},
    {path: "csomagok", component: Csomagok},
    {path: "velemenyek", component: Velemenyek},
    {path: "kosar", component: Kosar},
    {path:'fizetes', component:Fizetes}
];
