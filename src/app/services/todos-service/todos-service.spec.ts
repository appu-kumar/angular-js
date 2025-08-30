import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodosService } from './todos-service';

describe('TodosService', () => {
  let component: TodosService;
  let fixture: ComponentFixture<TodosService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodosService]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodosService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
