import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayRooms } from './display-rooms';

describe('DisplayRooms', () => {
  let component: DisplayRooms;
  let fixture: ComponentFixture<DisplayRooms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisplayRooms]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DisplayRooms);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
