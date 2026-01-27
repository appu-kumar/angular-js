import { AfterViewInit, Component, OnInit, SkipSelf, ViewChild, ViewContainerRef} from '@angular/core';
import { RouterOutlet, RouterState, RouterLink } from '@angular/router';
import { UserProfile } from './components/user-profile/user-profile';
import { RoomsComponent } from './components/rooms/rooms';
import { Container } from "./components/container/container";
import { Header } from './components/header/header';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { todosType } from './interfaces/todosType';
import { Observable } from 'rxjs';
import { TodosService } from './services/todos-service/todos-service';
import { Todos } from "./components/todos/todos";
import { HelloWorldO1Component } from "./components/hello-world-o1/hello-world-o1";
import { CarInfo } from './components/car-info/car-info';
export interface Car { make:string, model:string, year:number, color:string} 
@Component({
  selector: 'gt-root',
  standalone: true,
  imports: [UserProfile, Container, Header, RoomsComponent, CommonModule, RouterOutlet, RouterLink, Todos, HelloWorldO1Component, CarInfo],
  templateUrl: './app.html',
  // template: '<p>My name is Appu Kumar</p>'
  styleUrl: './app.css'
})
export class App implements AfterViewInit, OnInit {

  totalTodos$!: Observable<number>;
  carList: Car[] = [ {make:'Toyota', model:'Camry', year:2020, color:'Red'},
                        {make:'Honda', model:'Accord', year:2019, color:'Blue'},
                        {make:'Ford', model:'Mustang', year:2021, color:'Black'},
                        {make:'Chevrolet', model:'Malibu', year:2018, color:'White'},
                        {make:'Nissan', model:'Altima', year:2022, color:'Gray'} ];
  favCars: Car[] = []                      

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

      console.log('location',window.location.origin) 
  }



  ngAfterViewInit(): void {
   this.vcr.createComponent(RoomsComponent)
  }

  handleAddToFavCars(car:Car){
    this.favCars.push(car);
  }
}
