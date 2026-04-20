import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit{


  constructor(private  http:HttpClient, private route:Router){

  }
  ngOnInit(): void {
    this.route.navigate(['/app/user/home/projects']);
  }
  openCity(cityName:any){
    var i;
    var x = document.getElementsByClassName("city");
    console.log(x)
    for (i = 0; i < x.length; i++) {
      console.log(x[i]);
      // x[i].style.display = "none";  
    }
    // document.getElementById(cityName).style.display = "block";  
  }
}
