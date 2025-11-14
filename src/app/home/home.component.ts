import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  
// Pass data from one page to another
  // constructor(private router:Router){}

  // goToProfile(name: string){

    // this.router.navigate(['profile'], {queryParams:{name:'Harsh Kapoor'}});

    // this.router.navigate(['profile'], {queryParams:{name:name}});

    // this.router.navigate(['profile'], {queryParams:{name}}); // could be like this short hand property
  // }



  // Dynamic Routing 
  users = [
    {
      id:'1',
      name:'Harsh',
      email:'harsh@test.com'
    },
       {
      id:'2',
      name:'Mohit',
      email:'mohit@test.com'
    },
       {
      id:'3',
      name:'Sam',
      email:'sam@test.com'
    },
       {
      id:'4',
      name:'Sanchit',
      email:'sanchit@test.com'
    },
  ]
}

