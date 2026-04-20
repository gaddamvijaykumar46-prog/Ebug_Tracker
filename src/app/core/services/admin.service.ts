import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  getAdminProjects:any=[];
  users: any = [];
  constructor(private http: HttpClient) { }
  getAdminLogin() {
    return this.http.get('assets/usersList.json')
  }
  isLoggedIn(){
    const token = sessionStorage.getItem('token');
    const loggedUser:any =localStorage.getItem('loggedUser');
    const admin:any = JSON.parse(loggedUser)
    console.log((admin));
    if(token && admin.userType === "Admin"){
      return true
    }else {
      return false
    }
  }
  getProjects(){
    return this.http.get('assets/projects.json')
  }
  getAllTickets(){
    return this.http.get('assets/tickets.json')
  }
  getUserDetails(){
    return this.http.get('assets/usersList.json');
  }
  getAdminPro(){
    this.getProjects().subscribe((res:any)=>this.getAdminProjects=res.projects)
  }
  
}
