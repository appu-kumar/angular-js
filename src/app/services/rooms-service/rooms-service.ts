import { Component, Injectable } from '@angular/core';
import { RoomType } from '../../interfaces/rooms';

@Component({
  selector: 'gt-rooms-service',
  imports: [],
  templateUrl: './rooms-service.html',
  styleUrl: './rooms-service.css'
})
@Injectable({
  providedIn:'root'
})
export class RoomsService {
     rooms: RoomType[] = [
      {
        id: 1,
        roomType: 'Single',
        bookedBy: 'Aman Sharma',
        enteredTime: '2025-07-28T14:00:00',
        exitTime: '2025-07-29T10:00:00',
        cost: 1200,
        isBooked: false,
      },
      {
        id: 2,
        roomType: 'Double',
        bookedBy: 'Riya Verma',
        enteredTime: '2025-07-29T12:00:00',
        exitTime: '2025-07-30T09:00:00',
        cost: 2200,
        isBooked: false,
      },
      {
        id: 3,
        roomType: 'Deluxe',
        bookedBy: 'Rahul Mehta',
        enteredTime: '2025-07-30T13:00:00',
        exitTime: '2025-08-01T11:00:00',
        cost: 5000,
        isBooked: true,
      },
      {
        id: 4,
        roomType: 'Suite',
        bookedBy: 'Neha Singh',
        enteredTime: '2025-07-27T15:00:00',
        exitTime: '2025-07-30T10:30:00',
        cost: 7500,
        isBooked: false,
      },
      {
        id: 5,
        roomType: 'Double',
        bookedBy: 'Vikram Chauhan',
        enteredTime: '2025-07-30T10:00:00',
        exitTime: '2025-08-02T12:00:00',
        cost: 3300,
        isBooked: true,
      },
      {
        id: 6,
        roomType: 'Single',
        bookedBy: 'Pooja Thakur',
        enteredTime: '2025-07-26T16:00:00',
        exitTime: '2025-07-27T09:00:00',
        cost: 1100,
        isBooked: false,
      },
      {
        id: 7,
        roomType: 'Deluxe',
        bookedBy: 'Siddharth Jain',
        enteredTime: '2025-07-29T13:30:00',
        exitTime: '2025-08-01T10:00:00',
        cost: 4700,
        isBooked: true,
      },
      {
        id: 8,
        roomType: 'Suite',
        bookedBy: 'Meera Kapoor',
        enteredTime: '2025-07-28T11:00:00',
        exitTime: '2025-07-30T09:00:00',
        cost: 7100,
        isBooked: false,
      },
      {
        id: 9,
        roomType: 'Double',
        bookedBy: 'Ankit Gupta',
        enteredTime: '2025-07-30T12:00:00',
        exitTime: '2025-08-01T11:00:00',
        cost: 2600,
        isBooked: true,
      },
      {
        id: 10,
        roomType: 'Single',
        bookedBy: 'Kritika Joshi',
        enteredTime: '2025-07-25T14:00:00',
        exitTime: '2025-07-26T10:00:00',
        cost: 1150,
        isBooked: false,
      },
    ];

    getRoomsList(){
      return this.rooms;
    }
}
