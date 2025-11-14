import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {
  @Input() counter = 0
  name = "Harsh"
  // constructor(){
  //   console.log("hyy am inside constructor");
  //   this.name = "Kapoor"
  // }

  ngOnInit(){
    // console.log("hy now inside ngOnInit");
    // this.name = "Mohit"
  }

  // ngOnDestroy(){
  //   console.log("inside destroy");
    
  // }

  ngOnChanges(){
    // console.log("Inside ngOnChanges");
    
  }

}
