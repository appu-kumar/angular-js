import { Component, Input, Output, EventEmitter} from '@angular/core';
import { Car } from '../../app';

@Component({
  selector: 'gt-car-info',
  imports: [],
  templateUrl: './car-info.html',
  styleUrl: './car-info.css'
})
export class CarInfo {
  @Input() car!: Car;
  @Input() viewMode: 'view' | 'edit' = 'view';
  @Output() addToFavCars = new EventEmitter<Car>();




  handleAddToFavCars(car: Car) {
    this.addToFavCars.emit(car);
  }

}
