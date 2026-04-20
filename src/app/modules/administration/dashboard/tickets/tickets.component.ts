import { Component, OnInit } from '@angular/core';
import { AdminService } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-tickets',
  templateUrl: './tickets.component.html',
  styleUrls: ['./tickets.component.css']
})
export class TicketsComponent implements OnInit{
  allTickets:any
  constructor(private adminSer:AdminService){

  }
  ngOnInit(): void {
    this.adminSer.getAllTickets().subscribe((res:any)=>{
      console.log(res.allTickets);
      this.allTickets = res.allTickets
    })
  }
  changee(oo:any){
    alert(oo)
  }
  colorrr(type:any){
    if(type == "Completed"){
      return 'green'
    }else if(type == "Backlog"){
      return 'red'
    }else if(type == "Inprogress"){
      return 'orange'
    }
    else{
      return 
    }
  }
}
