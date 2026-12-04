import { Component } from '@angular/core';
import { TodoState } from '../todo/todo-state';

@Component({
  selector: 'app-todo2',
  templateUrl: './todo2.html',
  styleUrl: '../todo/todo.css',
})
export class Todo2 extends TodoState {}
