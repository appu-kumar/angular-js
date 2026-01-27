import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HelloWorldO1 } from './hello-world-o1';

describe('HelloWorldO1', () => {
  let component: HelloWorldO1;
  let fixture: ComponentFixture<HelloWorldO1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelloWorldO1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HelloWorldO1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
