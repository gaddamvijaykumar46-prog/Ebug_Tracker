import { Component, OnInit } from '@angular/core';
import { AdminService } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-customer-projects',
  templateUrl: './customer-projects.component.html',
  styleUrls: ['./customer-projects.component.css']
})
export class CustomerProjectsComponent implements OnInit{
  customerAlldetails: any;
  userAlldetails:any;
  selectedProjectDisplay: boolean = false;
  displayprojects=true;
  selectedProject: any;
  constructor(private adminSer:AdminService){

  }

  ngOnInit(): void {
    const loggedUser:any =localStorage.getItem('loggedUser');
    const admin:any = JSON.parse(loggedUser);
    this.userAlldetails=admin;
    console.log(admin)
  }
  userInvolvedProjects(){
    
  }
  gotoSelectedProject(pro:any){
    console.log(pro);
     this.selectedProject = this.userAlldetails.projects.find((e:any)=> e.projectId == pro);
     console.log(this.selectedProject)
    this.selectedProjectDisplay = true
    this.displayprojects = false;

  }
  colorrr(type:any){
    if(type == "Completed"){
      return 'orange'
    }else if(type == "Backlog"){
      return 'red'
    }else if(type == "Inprogress"){
      return 'green'
    }
    else{
      return 
    }
  }
  allProjects(){
    this.selectedProjectDisplay = false
    this.displayprojects = true;
  }
}
