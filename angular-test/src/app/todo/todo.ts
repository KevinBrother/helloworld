import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoState } from './todo-state';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo extends TodoState {}
