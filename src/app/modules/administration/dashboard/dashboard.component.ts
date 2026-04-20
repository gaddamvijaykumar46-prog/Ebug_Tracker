import { ConstantPool } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit{
  constructor(private route:Router,public adminser:AdminService
  ){

  }
  ngOnInit(): void {
    this.adminser.getProjects().subscribe((res:any)=>{
      this.adminser.getAdminProjects = res.projects;
      console.log(this.adminser.getAdminProjects)
    })
    this.route.navigate(['/app/admin/home/charts']);

  }
  cust(){
this.route.navigate(['home/cust'])
  }
}
