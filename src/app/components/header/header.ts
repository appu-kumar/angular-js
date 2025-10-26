import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'gt-header',
  imports: [CommonModule,RouterOutlet],
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Header implements OnInit,OnDestroy{

   title:string = '';

   @Input() appName: string = '';

   constructor() {
     console.log("first");
   }

   ngOnInit(): void {
      console.log("second",this.appName)
   }

   ngOnDestroy(): void {
      console.log("destroy")
   }


}
