import { HttpClient } from '@angular/common/http';
import { Component, Injectable } from '@angular/core';
import { todosType } from '../../interfaces/todosType';
import { map } from 'rxjs';

@Component({
  selector: 'gt-todos-service',
  standalone:true,
  imports: [],
  templateUrl: './todos-service.html',
  styleUrl: './todos-service.css',
})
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
}
