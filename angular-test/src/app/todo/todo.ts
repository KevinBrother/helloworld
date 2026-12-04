import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo {
  protected draft = '';
  protected readonly todos = signal<TodoItem[]>([]);
  protected readonly remaining = computed(
    () => this.todos().filter((todo) => !todo.completed).length,
  );
  private nextId = 1;

  protected addTodo(): void {
    const text = this.draft.trim();
    if (!text) return;

    const todo: TodoItem = { id: this.nextId++, text, completed: false };
    this.todos.update((todos) => [...todos, todo]);
    this.draft = '';
  }

  protected toggleTodo(id: number): void {
    this.todos.update((todos) =>
      todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
    );
  }
}
