import { Component, OnInit} from '@angular/core';
import { map, Observable, of, Subscription, tap } from 'rxjs';
import { AsyncPipe,JsonPipe } from '@angular/common';
import { Todo, TodosService } from '../../services/todos-service/todos-service';
import { PostService } from '../../services/post-service/post-service';


@Component({
  selector: 'gt-todos',
  imports: [AsyncPipe,JsonPipe],
  standalone: true,
  templateUrl: './todos.html',
  styleUrl: './todos.css'
})
export class Todos implements OnInit {

   todosLen$: any;
   todos:any;
   todos$!: Observable<{ userId: number; title: string }[]>;
   todosSub!:Subscription;
   todosAll$: any;
   id:number = 1;
   posts$! : Observable<any>;
   post$!:Observable<any>;
   numbers$ = of([1,2,3,4]);   // of, from, interval, timer. all give the observal means return observal
   constructor(private todosService: TodosService, private postService: PostService){
     this.numbers$.pipe(map((ele: any[])=> ele.filter(e => e%2 === 0))).subscribe((num) => {
      console.log('new',num)
     })
     this.posts$ = this.postService.sharedData$;
     this.post$ = this.postService.postData$;
   }

  ngOnInit(): void{
    this.todosLen$ = this.todosService.getTotalTodos();
    // this.todosSub = this.todosService.getTodos()
    // .pipe(map((todos) => todos.map(todo => ({ userId: todo.userId, title: todo.title }))))
    // .subscribe((data)=> this.todos = data);

    // second way this best one okay
    this.todos$ = this.todosService.getTodos()
    .pipe(
      tap((data)=> this.todosAll$ = data),        // tap is use to take original response
      map((todos:Todo[]) => todos.map(todo => ({ userId: todo.userId, title: todo.title }))) // map is used to get modified data
    )

    this.postService.getPosts();
    
  } 

   ngOnDestroy(): void {
    if (this.todosSub) {
      this.todosSub.unsubscribe();
      console.log('Unsubscribed successfully ✅');
    }
  }

  getId(event:any){
    this.id = event.target.value;
    this.postService.getPost(this.id);
  }

}
