import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuillModule } from 'ngx-quill'
import { CustomerRoutingModule } from './customer-routing.module';
import { HomeComponent } from './home/home.component';
import { TicketFlowComponent } from './home/ticket-flow/ticket-flow.component';
import { CustomerProjectsComponent } from './home/customer-projects/customer-projects.component';
import { CustomerTicketsComponent } from './home/customer-tickets/customer-tickets.component';
// import { RichTextEditor ,ToolbarService,LinkService,ImageService,HtmlEditorService} from '@syncfusion/ej2-angular-richtexteditor';
import {MatButtonModule} from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
@NgModule({
  declarations: [
    HomeComponent,
    TicketFlowComponent,
    CustomerProjectsComponent,
    CustomerTicketsComponent
  ],
  imports: [
    CommonModule,FormsModule,
    CustomerRoutingModule,QuillModule,MatButtonModule,ReactiveFormsModule
  ],
  providers:[]
})
export class CustomerModule { }
