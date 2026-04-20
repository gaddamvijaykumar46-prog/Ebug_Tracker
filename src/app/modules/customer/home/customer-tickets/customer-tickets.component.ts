import { Component, OnInit, ViewChild } from '@angular/core';
import { RichTextEditorComponent } from '@syncfusion/ej2-angular-richtexteditor';
import { QuillEditorComponent } from 'ngx-quill';
import { AdminService } from 'src/app/core/services/admin.service';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import Tribute from 'tributejs';
@Component({
  selector: 'app-customer-tickets',
  templateUrl: './customer-tickets.component.html',
  styleUrls: ['./customer-tickets.component.css']
})
export class CustomerTicketsComponent implements OnInit{
  @ViewChild('exampleRTE')
  public rteObject ! : QuillEditorComponent
  allTickets: any;
  selectedBugDetails:any;
  commentForm:any
 
  constructor(private adminSer:AdminService, public fb:FormBuilder){

  }
  onCreate(){
    let list: Tribute<{key:string;value:string}> =new Tribute({
      values:[{key:'vijay',value:'kumar'}]
    })
    list.attach(this.rteObject.content)
  }
  ngOnInit(): void {
    const loggedUser:any =localStorage.getItem('loggedUser');
    const admin:any = JSON.parse(loggedUser);
    this.allTickets=admin.tickects;
    console.log(admin);
    this.commentForm = this.fb.group({
      comment:new FormControl
    })
  }
  selectedBug(id:any){
   this.selectedBugDetails = this.allTickets.find((t:any)=> t.ticketId == id)
    console.log(this.selectedBugDetails);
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
  addComment(){
    console.log(this.commentForm.value)
  }
}
