import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { TicketFlowComponent } from './home/ticket-flow/ticket-flow.component';
import { CustomerProjectsComponent } from './home/customer-projects/customer-projects.component';
import { CustomerTicketsComponent } from './home/customer-tickets/customer-tickets.component';

const routes: Routes = [
  {path:"",component:HomeComponent,pathMatch:'full',
  },
  {path:"home",component:HomeComponent,
    children:[{path:"",component:TicketFlowComponent,pathMatch:"full"},
      {path:"dashboard",component:TicketFlowComponent},
      {path:"projects",component:CustomerProjectsComponent},
      {path:"tickets",component:CustomerTicketsComponent}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerRoutingModule { }
