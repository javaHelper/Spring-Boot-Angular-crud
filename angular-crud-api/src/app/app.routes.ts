import { Routes } from '@angular/router';
import { UserList } from './user-list/user-list';
import { UserCreate } from './user-create/user-create';
import { UserUpdate } from './user-update/user-update';

export const routes: Routes = [
    { path: '', redirectTo: 'users', pathMatch: 'full' },
    { path: 'users', component: UserList },
    { path: 'users/create', component: UserCreate },
    { path: 'users/edit/:id', component: UserUpdate }
];