import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProjectComponent } from './dashboard/project/project.component';
import { CustomersComponent } from './dashboard/customers/customers.component';
import { TicketsComponent } from './dashboard/tickets/tickets.component';
import { AuthenticationGuard } from 'src/app/core/gaurds/authentication.guard';
import { DashboardChartsComponent } from './dashboard/dashboard-charts/dashboard-charts.component';

const routes: Routes = [
  {
    path: "", component: DashboardComponent, pathMatch: "full",
  },
  {
    path: "home", component: DashboardComponent,
    children: [ 
      { path: "", component: ProjectComponent },
      { path: "projects", component: ProjectComponent },
      {path:'customer',component:CustomersComponent},
      {path:'tickets', component:TicketsComponent},
      {path:"charts",component:DashboardChartsComponent}
     ]
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdministrationRoutingModule { }
