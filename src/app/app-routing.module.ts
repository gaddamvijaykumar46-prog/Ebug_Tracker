import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { CommonComponent } from './common/common.component';
import { AuthenticationGuard } from './core/gaurds/authentication.guard';
import { NotfoundComponent } from './common/notfound/notfound.component';

const routes: Routes = [
  { path: "", component: LoginComponent, pathMatch: "full" },
  { path: "login", component: LoginComponent },
  {
    path: "app", component: CommonComponent, children: [
      {
        path: "admin", loadChildren: () => import('./modules/administration/administration.module').then(m => m.AdministrationModule),
        canActivate: [AuthenticationGuard],
      },
      { path: "user", loadChildren: () => import('./modules/customer/customer.module').then(m => m.CustomerModule) },
      { path: "staff", loadChildren: () => import('./modules/staff/staff.module').then(m => m.StaffModule) }
    ]   
  }, 
  { path: "**", component: NotfoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { onSameUrlNavigation: 'reload' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
