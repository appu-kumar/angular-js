export interface RoomType {
  id: number;
  roomType: 'Single' | 'Double' | 'Deluxe' | 'Suite';
  bookedBy: string;
  enteredTime: string;
  exitTime: string;
  cost: number;
  isBooked: boolean;
}
