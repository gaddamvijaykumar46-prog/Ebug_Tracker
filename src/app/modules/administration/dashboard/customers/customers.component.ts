import { Component, OnInit } from '@angular/core';
import { AdminService } from 'src/app/core/services/admin.service';
import { FormGroup,FormBuilder, FormControl } from '@angular/forms';
@Component({
  selector: 'app-customers',
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.css']
})
export class CustomersComponent implements OnInit {

  searchForm:any 

  usersList:any[] = [];
  userMain: any[]=[];
  constructor(public adminservice:AdminService, public fb:FormBuilder){

  }

  ngOnInit(): void {
    this.adminservice.getUserDetails().subscribe((res:any)=>{
      console.log(res)
      this.usersList = res.users;
      this.userMain = this.usersList 
      console.log(this.usersList[0])
    });
    this.searchForm = this.fb.group({
      search: new FormControl
    })
  }
  search(form:any){
    this.userMain = this.usersList.filter((ele) => ele.userName == form.search);
    if(form.search == '' || form.search.length<3){
      this.userMain = this.usersList
    }
  }
}
