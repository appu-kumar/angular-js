import { HttpClient } from '@angular/common/http';
import { Component, Injectable } from '@angular/core';
import { todosType } from '../../interfaces/todosType';
import { map } from 'rxjs';


export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'   
})
export class TodosService {
  constructor(private http: HttpClient) {}

  getTotalTodos() {
    return this.http
      .get<todosType[]>('https://jsonplaceholder.typicode.com/posts')
      .pipe(map((todos) => todos.length));
  }

  getTodos() {
    return this.http.get<Todo[]>('https://jsonplaceholder.typicode.com/todos');
  }

}
