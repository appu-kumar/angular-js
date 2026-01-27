import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, shareReplay } from "rxjs";

@Injectable({providedIn: 'root'})
export class PostService {
  
     private sharedData = new BehaviorSubject<any>(null);  // can not make public otherwise any subscriber can modify this
     private postData = new BehaviorSubject<any>(null);
     constructor(private http: HttpClient){}
     sharedData$ = this.sharedData.asObservable();
    private postCache = new Map<number, Observable<any>>();
    postData$ = this.postData.asObservable();
     getPosts(){
        this.http.get("https://jsonplaceholder.typicode.com/posts")
        .pipe(shareReplay(1))
        .subscribe((data)=>this.sharedData.next(data));
     }

    getPost(id: number) {
        if (!this.postCache.has(id)) {
            const request$ = this.http
            .get("https://jsonplaceholder.typicode.com/posts/" + id)
            .pipe(shareReplay(1));
            this.postCache.set(id, request$);
        }
       this.postCache.get(id)?.subscribe((data)=>this.postData.next(data));
    }


}