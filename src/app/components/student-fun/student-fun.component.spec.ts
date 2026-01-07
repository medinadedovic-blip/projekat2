import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentFunComponent } from './student-fun.component';

describe('StudentFunComponent', () => {
  let component: StudentFunComponent;
  let fixture: ComponentFixture<StudentFunComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentFunComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentFunComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
