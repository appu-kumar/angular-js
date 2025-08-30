import { AfterViewInit, Component, OnInit, SkipSelf, ViewChild, ViewContainerRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserProfile } from './components/user-profile/user-profile';
import { Rooms } from './components/rooms/rooms';
import { Container } from "./components/container/container";
import { Header } from './components/header/header';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { todosType } from './interfaces/todosType';
import { Observable } from 'rxjs';
import { TodosService } from './services/todos-service/todos-service';

@Component({
  selector: 'gt-root',
  imports: [UserProfile, Container,Header,Rooms,CommonModule],
  templateUrl: './app.html',
  // template: '<p>My name is Appu Kumar</p>'
  styleUrl: './app.css'
})
export class App implements AfterViewInit, OnInit {

  totalTodos$!: Observable<number>;

  constructor(private http:HttpClient, @SkipSelf() private todosService: TodosService ){}

  numberStream$ = new Observable((observer)=>{
     observer.next(1);
     observer.next(2);
     observer.next(3);
     observer.next(4);
     observer.complete();
  })
  
  todos: todosType[] = [];

  @ViewChild('user',{read:ViewContainerRef}) vcr !: ViewContainerRef;
  isHeaderVisible: boolean = false;



  appName:string = 'greytip'

  ngOnInit(){
      this.http.get<todosType[]>('https://jsonplaceholder.typicode.com/posts')
      .subscribe(data => {
        console.log('data',data)
        this.todos = data;
      });

      this.numberStream$.subscribe({
        next: (num) => console.log(num),
        complete: () => console.log('Complete'),
        error: (err) => console.log("error"),
      })
      this.numberStream$.subscribe((num)=>{
         console.log(num);
      })

       this.totalTodos$ = this.todosService.getTotalTodos();


  }



  ngAfterViewInit(): void {
   this.vcr.createComponent(Rooms)
  }
}
