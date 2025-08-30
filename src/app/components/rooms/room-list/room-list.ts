import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoomType } from '../../../interfaces/rooms';

@Component({
  selector: 'gt-room-list',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './room-list.html',
  styleUrl: './room-list.css',
})
export class RoomList {
  constructor() {}

  @Input() roomList: RoomType[] = [];
  @Output() selectRoom = new EventEmitter<RoomType>();

  onSelect(room: RoomType){
    this.selectRoom.emit(room)
  }
}
