import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdministrationRoutingModule } from './administration-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProjectComponent } from './dashboard/project/project.component';
import { CustomersComponent } from './dashboard/customers/customers.component';
import { TicketsComponent } from './dashboard/tickets/tickets.component';
import { DashboardChartsComponent } from './dashboard/dashboard-charts/dashboard-charts.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    DashboardComponent,
    ProjectComponent,
    CustomersComponent,
    TicketsComponent,
    DashboardChartsComponent
  ],
  imports: [
    CommonModule,
    AdministrationRoutingModule,
    ReactiveFormsModule
  ]
})
export class AdministrationModule { }
