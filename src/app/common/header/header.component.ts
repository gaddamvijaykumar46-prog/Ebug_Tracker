import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/admin.service';
import { FormGroup, FormControl, Validators } from '@angular/forms'
import { ConstantPool } from '@angular/compiler';
import { tick } from '@angular/core/testing';
@Component({
  selector: 'app-headerr',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderrComponent implements OnInit{
  projectpop:any = 'none'
  issuepop: any = 'none'
  loggedUser:any;
  projects: any;
  contactForm:any = new FormGroup({})
constructor(private route:Router,private admiser:AdminService){

}
ngOnInit(): void {
  this.admiser.getProjects().subscribe((res:any)=>{
    this.admiser.getAdminProjects = res.projects;
    console.log(this.admiser.getAdminProjects);
    this.projects = this.admiser.getAdminProjects
  })
  this.contactForm = new FormGroup({
    projectId: new FormControl(),
    IssuePriority: new FormControl(),
    ticketType: new FormControl(),
    ticket_summary: new FormControl(),
    desc: new FormControl(),
  })
  // this.admiser.getAdminPro()
  const user:any = localStorage.getItem('loggedUser');
this.loggedUser = JSON.parse(user);
console.log(this.loggedUser);
this.admiser.getProjects().subscribe((res:any) => {this.admiser.getAdminProjects = res.projects})
// this.projects=this.admiser.getAdminProjects;
console.log(this.projects);

// const adminPro = this.admiser.getAdminProjects;
// localStorage.setItem('adminProjects',JSON.stringify(adminPro));
}
addProject(form:any){
  this.projectpop='none'
  let pro:any={}
  console.log(form);
  const prId = form.value.proname
  pro['projectId']='PR'+ prId;
  pro['projectId'].toUpperCase();
  pro['projectName']=form.value.proname;
  pro['desc']=form.value.prodesc;
  pro['tickects'] = []
  this.admiser.getAdminProjects.push(pro);
  console.log(this.admiser.getAdminProjects)
  this.projects  = this.admiser.getAdminProjects
  // localStorage.setItem('adminProjects',JSON.stringify(this.admiser.getAdminProjects));
  // this.getLocalProjects();
}
getLocalProjects(){
  const pro:any = localStorage.getItem('adminProjects');
  this.admiser.getAdminProjects =JSON.parse(pro)
}
  projectPop(type:any){
    if(type == "issue"){
      this.projectpop = "block";
    }else{
      this.issuepop = "block"
    }

  }
  logout(){
    alert('hi')
    sessionStorage.clear();
    this.route.navigate(['/login'])
  }
  addIssue(form:any){
    console.log(form.value);
    // {"ticketId":"P-347","ticketType":"BUG","projectId":"PRBLS","IssuePriority":"SEVERE",
    //   "ticket_summary":"Issue in delete function","assignee":"User123","status":"Completed","desc":"testing"}
    // projectId: new FormControl(),
    // IssuePriority: new FormControl(),
    // ticketType: new FormControl(),
    // ticket_summary: new FormControl(),
    // desc: new FormControl(),
    const ticket = form.value;
          ticket['ticketId'] ="P"+ticket.ticket_summary;
          ticket['status']="Backlog"
          this.admiser.getAdminProjects=this.admiser.getAdminProjects.map((pro:any)=>{
            console.log(pro)
            if(ticket.projectId == pro.projectId){
              pro.tickects.push(ticket)
            }
          })





    }
  
}
