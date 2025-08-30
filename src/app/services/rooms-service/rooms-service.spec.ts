import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoomsService } from './rooms-service';

describe('RoomsService', () => {
  let component: RoomsService;
  let fixture: ComponentFixture<RoomsService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoomsService]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoomsService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
