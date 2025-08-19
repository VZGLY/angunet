import { Routes } from '@angular/router';
import { Details } from './details/details';
import { Login } from './pages/login/login';
import { BookList } from './pages/book-list/book-list';

export const routes: Routes = [
    {path : 'book', component : BookList, children : [
        {path : 'details/:id', component : Details},
    ]},
    {path : 'login', component : Login}
];
