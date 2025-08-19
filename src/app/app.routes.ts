import { Routes } from '@angular/router';
import { Details } from './details/details';
import { Login } from './pages/login/login';
import { BookList } from './pages/book-list/book-list';
import { logGuardGuard } from './guards/log-guard-guard';
import { booksResolver } from './resolvers/books-resolver';
import { detailsResolver } from './resolvers/details-resolver';

export const routes: Routes = [
    {   path : 'book', component : BookList, 
        canActivate : [logGuardGuard], 
        resolve : {
            books : booksResolver
        },
        children : [
        {path : 'details/:id', 
            component : Details,
            resolve : {
                detail : detailsResolver
            }},
    ]},
    {path : 'login', component : Login}
];
