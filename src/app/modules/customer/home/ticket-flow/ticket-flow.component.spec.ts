import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketFlowComponent } from './ticket-flow.component';

describe('TicketFlowComponent', () => {
  let component: TicketFlowComponent;
  let fixture: ComponentFixture<TicketFlowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TicketFlowComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketFlowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
