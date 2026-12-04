import { Routes } from '@angular/router';
import { Todo } from './todo/todo';
import { Todo2 } from './todo2/todo2';

export const routes: Routes = [
  { path: 'todo', component: Todo },
  { path: 'todo2', component: Todo2 },
];
