import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { AdminService } from '../core/services/admin.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginForm: any;
  adminProjects: any=[];
  regForm:any
  constructor(public fb: FormBuilder, private adminser: AdminService, private route: Router,public http:HttpClient) {
    this.regForm = this.fb.group({
      email:new FormControl('',[Validators.required])
    })
  } 
  data: any[] = [];

  ngOnInit(): void { 

    this.http.get('http://api.example.com/data')
            .subscribe((response:any) => {
              this.data = response;
            });
    sessionStorage.clear();
    this.loginForm = this.fb.group({
      userName: new FormControl('admin'),
      password: new FormControl('admin'),
    })

    this.getUsersWithSubscription()
  }
onsub(form:any){
  console.log(this.regForm);
}
  // interview question
  getUsersWithSubscription() {
    console.log("1" );
      this.adminser.getAdminLogin().subscribe(res => {
        this.adminProjects = res;
        console.log("2" );
      }) 
    console.log("3" );
    }

  login(form: any) {
    const user = form.value; 
    if (form.valid) {
      this.adminser.getAdminLogin().subscribe((res: any) => {
        const ress = res.users;
        const logged = ress.find((l: any) => user.userName == l.userName && user.password == l.password);
        localStorage.setItem('loggedUser', JSON.stringify(logged));
        if (user.userName == logged.userName && user.password == logged.password) {
          sessionStorage.setItem('token', res.authToken);
          if (logged.userType == 'Admin') {
            this.route.navigate(['app/admin'])
          } else if (logged.userType == 'User') {
            this.route.navigate(['app/user'])
          } else {
            this.route.navigate(['app/staff'])
          }
        }
      });
    } else {
      alert('please enter User & Password')
    }
  }
}
