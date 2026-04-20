import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  projectpop:any = 'none'
  issuePopup: any = 'none'


  projectPop(type:any){
    if(type == "issue"){
      this.projectpop = "block";
    }else{
      this.issuePopup = "block"
    }

  }
}
