import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { RoomType } from '../../interfaces/rooms';
import { RoomList } from './room-list/room-list';
import { CommonModule } from '@angular/common';
import { Header } from '../header/header';
import { RoomsService } from '../../services/rooms-service/rooms-service';
@Component({
  selector: 'gt-rooms',
  imports: [CommonModule,RoomList,Header],  // add imports so that we can use in the template means rooms.html okay. 
  standalone: true,
  templateUrl: './rooms.html',
  styleUrl: './rooms.css',
})
export class RoomsComponent implements OnInit, AfterViewInit{
  constructor(private roomsService: RoomsService ) {}

  bookings: RoomType[] = [];
  selectedRooms: RoomType[]=[];

  // {static:true} means xyz is available in ngOnInit
  @ViewChild(Header,{static:true}) xyz!: Header;

  ngOnInit(): void {
    this.bookings = this.roomsService.getRoomsList();
  }

  
  ngAfterViewInit(): void {
     console.log('xyz in after view ', this.xyz);
     this.xyz.title = 'raju Kumar'
  }

  addSelectedRoom(room: RoomType){
    this.selectedRooms.push(room)
  }
}
