import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerProjectsComponent } from './customer-projects.component';

describe('CustomerProjectsComponent', () => {
  let component: CustomerProjectsComponent;
  let fixture: ComponentFixture<CustomerProjectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CustomerProjectsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomerProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
