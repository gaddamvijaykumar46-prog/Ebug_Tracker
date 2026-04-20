import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.css']
})
export class ProjectComponent {
  projects: any;
  selectedProject: any;
  selectedProjectDisplay: boolean = false;
  displayprojects = true;
  constructor(public route: Router, private adminSer: AdminService) {

  }

  ngOnInit(): void {
    this.projects = this.adminSer.getAdminProjects;
    console.log(this.projects);
  }

  gotoSelectedProject(pro: any) {
    console.log(pro);
    this.selectedProject = this.projects.find((e: any) => e.projectId == pro);
    console.log(this.selectedProject)
    this.selectedProjectDisplay = true;
    this.displayprojects = false;

  }
  colorrr(type: any) {
    if (type == "Completed") {
      return 'green'
    } else if (type == "Backlog") {
      return 'red'
    } else if (type == "Inprogress") {
      return 'orange'
    }
    else {
      return
    }
  }
  allProjects() {
    // alert('jioi')
    this.selectedProjectDisplay = false
    this.displayprojects = true;
  }
}
// dfgfd zdfg sdfg 
// fadkdx dsdgsdfdesdcdsesdgsdegsde ngfgfggg
// ffff gfdgfdfg hgfhghgf nbnbghg fhfvhf cgdfggc ghhgvvhgnbnbnvbhjhjnv ccvcvcvcv cvcfcvcvgjhf
// ghgvh hhvhbh hghvgh  jvbhjbvjhb jbhjbjbhj  jb nvghj bjn jbghjvb bjvgjvj jbgvjvgjhvghghg
// hghfgh fghvbcf bfcgfcv  cfhff vgdgftfycv hghhffgh jgfjghjfhf vgfhfghfg hghfh jhfhft fytrfhg 
// weqerwae uytuytr czcxzvd mnbvvhv lkjhjhg poiuiouyu ewqewa fdsadsadz gfdhdhgx jhgfjhgf bvcbcxxtgfc
// rewqrewqr dsadf uytrue poiuoiuy ljkhff mnbvc xzdsaga chgfdhdtc grewasd poiuhkjjkg bvcbnczfz
// reqewad hgfdhgsf hcncnvx zcxagfh poiupiu mnbnmv kllkjhkg ewqewafd poiunb vccxzvsads tetgfd hgfdfdac
// reqwqr utuyrre poioiugh nbvbvcth cxzcxads mnbmj lkhkjg pouoiuyt reqewqa vbcxcxzgf jhghjgfhgd jhfhgfhd
// ewqrewqa ytuutryr poiuiu mnmbkhkj 
// 
// 
// 
// 
// 
// 
//  
// 
// 
// 
// 
// 
