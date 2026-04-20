import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { AdministrationModule } from './modules/administration/administration.module';
import { CustomerModule } from './modules/customer/customer.module';
import { StaffModule } from './modules/staff/staff.module';
import { ReactiveFormsModule } from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import { HeaderComponent } from './header/header.component';
import { CommonComponent } from './common/common.component';
import { HeaderrComponent } from './common/header/header.component';
import { NotfoundComponent } from './common/notfound/notfound.component';
import { QuillModule } from 'ngx-quill'
import { FormsModule } from '@angular/forms';
import * as Quill from "quill";
// import QuillMention from 'quill-mention';
//  Quill.register('modules/mention', QuillMention);
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import {MatExpansionModule } from "@angular/material/expansion";
@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    HeaderComponent,
    CommonComponent,
    HeaderrComponent,
    NotfoundComponent
  ],
  imports: [ 
    BrowserModule,QuillModule.forRoot(),FormsModule,
    AppRoutingModule,AdministrationModule,CustomerModule,StaffModule,
    ReactiveFormsModule,HttpClientModule,BrowserAnimationsModule,CKEditorModule,MatExpansionModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
 
 }
