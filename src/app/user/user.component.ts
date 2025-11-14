import { EmitterVisitorContext } from '@angular/compiler';
import { Component, EventEmitter, Input, Output} from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  // name : null | string = "";
  // constructor(private route: ActivatedRoute){}

  // ngOnInit(){
  //   this.route.params.subscribe((data) =>{
  //     console.log(data);  
      
  //     this.name = data['name']
      
  //   })
  // }


  // @Input() user : string = "";
  // @Input() city : string = "";


  @Output() getUsers = new EventEmitter();
  users = ['Harsh', 'Kapoor', 'Mohit', 'Sam'];

  // ngOnInit(){
  //   this.getUsers.emit(this.users);
  // }
   loadData(){
    this.getUsers.emit(this.users);
  }
}
