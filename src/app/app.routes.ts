import { Routes } from '@angular/router';
import { Details } from './details/details';
import { Login } from './pages/login/login';

export const routes: Routes = [
    {path : 'details/:id', component : Details},
    {path : 'login', component : Login}
];
