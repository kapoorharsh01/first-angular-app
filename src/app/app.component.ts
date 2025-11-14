import { afterNextRender, afterRender, afterRenderEffect, Component, computed, effect, Signal, signal, ViewChild, viewChild, WritableSignal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ProfileComponent } from './profile/profile.component';
import { PostsComponent } from './posts/posts.component';
import { FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, formatCurrency, NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { HeaderComponent } from './header/header.component';
import { UserComponent } from './user/user.component';
import { CurrencyConverterPipe } from './pipe/currency-converter.pipe';
import { AdminComponent } from './admin/admin.component';
import { ProductService } from './services/product.service';
import { UsersService } from './services/users.service';
import { Observable } from 'rxjs';
import { User } from './interfaces/user';

@Component({
  selector: 'app-root',
  imports: [NgIf, NgFor, NgSwitchCase, NgSwitch, NgSwitchDefault, RouterOutlet, RouterLink, HeaderComponent, ReactiveFormsModule, FormsModule, UserComponent, CommonModule, CurrencyConverterPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'first-angular-app';
  // name:string = 'Harsh Kapoor';
  // x = 10; y = 10;

  // data: number|string = "Harry"
  // simple(){
  //   const name = 'harsh'
  // }

  // handleClickEvent(){
  //   console.log("Function called")
  //   this.otherFunction() // this means current class 

  // }

  // otherFunction(){
  //   console.log("Other function")
  // }
  
  // updateName(){
  //   this.data = 20
  // }

  // updateVar(){
  //   let x : number | string = 30
  //   x = "harry"
  //   console.log(x)
  // }

  // sum(a: number, b: number){
  //   console.log(a+b)
  // }
  
  // count = 0
  // handleIncrement(){
  //   this.count = this.count + 1
  // }

  // handleDecrement(){
  //   this.count = this.count - 1;
  // }

  // handleReset(){
  //   this.count = 0
  // }

  // handleCounter(val: string) {
  //   if (val == 'minus') {
  //     if (this.count > 0) {
  //       this.count = this.count - 1;
  //     }
  //   }
  //   else if (val == 'plus') {
  //     this.count = this.count + 1
  //   }
  //   else {
  //     this.count = 0
  //   }
  // }

  //Events
  // handleEvent(event: Event){
    // console.log("function called", event);
    // console.log("function called", event.type);
    // console.log("function called", event.target);
    // console.log("function called", (event.target as Element).classList);
    // console.log("function called", (event.target as Element).className);
    // console.log("value", (event.target as HTMLInputElement).value);
  // }

  //Get & Set Input field value
  // name = ""
  // displayName = ""
  // email = ""
  // getName(event: Event){
  //   this.name = (event.target as HTMLInputElement).value;
  // }
  // showName(event: Event){
  //   this.displayName = this.name;
  // }

  // setName(){
  //   this.name = "harsh";
  // }

  // getEmail(val: string){
  //   this.email = val;
  // }

  // setEmail(){
  //   this.email = "harsh@gmail.com"
  // }


  // If Else | Control Flow
  // display = true
  // x = 10
  // toggleDiv = true

  // hide(){
  //   this.display = false;
  // }
  // show(){
  //   this.display = true;
  // }
  // toggle(){
  //   this.display =! this.display
  // }

  // toggleTwo(){
  //   this.toggleDiv =! this.toggleDiv 
  // }

  // ElseIf Condition
  // color = 0
  // handleColor(val: number){
  //   this.color = val 
  // }
  // handleInput(event : Event){
  //   this.color = parseInt((event.target as HTMLInputElement).value)
  // }



    // Switch case
    // color = 'red'
    // handleColor(val : string){
    //   this.color = val
    // }

    // changeColor(event : Event){
    //   this.color = (event.target as HTMLInputElement).value
    // }

    //Loops
    // users = ["Harsh", "Ankit", "Naman", "Amit"];
    // students = [
    //   {name:"Harsh", age:30, email: "Harsh@test.com"},
    //   {name:"Sam", age:30, email: "Sam@test.com"},
    //   {name:"Peter", age:30, email: "Peter@test.com"},
    //   {name:"Bruce", age:30, email: "Bruce@test.com"}
    // ]
    // getName(name: string){
    //   console.log(name);
    // }

    // Signals
    // count = signal(10);
    // x = 20;
    // constructor(){
    //   effect(()=>{
    //     // console.log(this.x);
    //     console.log(this.count());
        
    //   })
    // }
    // updateValue(val: string){
    //   if(val == 'inc') this.count.set(this.count()+1);
    //   // this.x = this.x + 1;

    //   else this.count.set(this.count()-1);
    // }

  // Datatype : Signals 
  // data : WritableSignal<number | string> = signal(10);
  // data : WritableSignal<number> = signal(10);
  // count : Signal<number> = computed(() => 20)

  // updateSignal(){
  //   this.data.set("Harsh");
    // this.count.set(100);

    // this.data.update((val)=>val+1);
  // }

  //Computed Signal
  // x = 10;
  // y = 20;
  // z = this.x + this.y
  // x = signal(10);
  // y = signal(20);
  // z = computed(()=>this.x() + this.y())

  // showValue(){
    // console.log(this.z);
    // this.x = 100;
    // this.z = this.x + this.y; // if u want to update z's value without this line so this can't be possible in normal property (COULD AN INTERVIEW QUES), possible via Computed Signal
    // console.log(this.z);

  //   console.log(this.x());
  //   this.x.set(100);
  //   console.log(this.z());
  // }

  // updateX(){
  //   this.x.set(200)
  // }

  
  //Effect
  // userName = signal('Harsh');
  // count = signal(0);
  // displayHeading = false;
  

  // constructor(){
  //   effect(()=>{
  //     // console.log(this.userName());
  //     if(this.count() == 2){
  //       this.displayHeading = true;
  //       setTimeout(()=>{
  //         this.displayHeading = false;
  //       }, 2000)
  //     }
  //     else{
  //       this.displayHeading = false;
  //     }
  //   })
  // }

  // toggleValue(){
  //     // this.displayHeading = !this.displayHeading;
  //     this.count.set(this.count()+1)
  // }


  // For Loop contextual variables
// users = ['Harsh', 'Kapoor', 'Mohit', 'Sam']
// users = []


// Two way binding
// name = "Harsh";

// below one's time consuming
// updateName(event: Event){
//   const val = (event.target as HTMLInputElement).value;
//   this.name = val;
// }

//TO DO LIST
// task = "";
// taskList:{id:number, task: string}[] = []

// addTask(){
//   this.taskList.push({id: this.taskList.length+1, task: this.task})
//   this.task = ''
//   console.log(this.taskList);
  
// }


// deleteTask(taskId: number){
//   this.taskList = this.taskList.filter((item)=>item.id != taskId)
// }


// Dynamic Styling
// bgColor = "skyblue"
// fontSize = "40"
// headingSizeBig = "80px"
// headingSizeSmall = "30px"

// zoom = true

// updateHeadingSize(){
//   this.zoom = !this.zoom
// }



// DIRECTIVES
// show = true 


// *ng for directive
// students = ["Harsh", "Kapoor", "Arjun", "Karan"]
// studentsData = [
//   {
//     name: 'Harsh',
//     age: '30',
//     email: 'harsh@test.com',
//     subjects : ["Maths", "Physics", "History"]
//   },

//   {
//     name: 'Arjun',
//     age: '40',
//     email: 'arjun@test.com',
//     subjects : ["Chemistry", "Mechatronics", "AI"]
//   },

//   {
//     name: 'Karan',
//     age: '50',
//     email: 'karan@test.com',
//     subjects : ["Robotics", "Polity", "Biology"]
//   }

// ]

//*ngIf Directive
// login = false
// block = 0

// updateBlock(){
//   this.block++;
// }

// *ngSwitch Directive
// color = "black"

// changeColor(color: string){
//   this.color = color
// }


//Basic of reactive forms
// name = new FormControl('Harsh');
// password = new FormControl('123');

// displayValue(){
//   console.log(this.name.value, this.password.value);
  
// }

// setValues(){
//   this.name.setValue('Mohit');
//   this.password.setValue('111');
// }

//Form Grouping in Reactive forms

// profileForm = new FormGroup({
//   name : new FormControl('Harsh'),
//   password : new FormControl('123'),
//   email : new FormControl('harsh@test.com')
// })

// onSubmit(){
//   console.log(this.profileForm.value.email);
// }

// setValue(){
//   this.profileForm.setValue({
//     name:'Sam',
//     password: '321',
//     email: 'sam@test.com'
//   })
// }

//Reactive Forms Validation

// profileForm = new FormGroup({
//   name : new FormControl('',[Validators.required]),
//   password : new FormControl('', [Validators.required, Validators.minLength(5)]),
//   email : new FormControl('', [Validators.required, Validators.maxLength(50), Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")])
// });


// onSubmit(){
//   console.log(this.profileForm.value);
// }

// //getter methods 
// get name(){
//   return this.profileForm.get('name');
// }

// get password(){
//   return this.profileForm.get('password');
// }

// get email(){
//   return this.profileForm.get('email');
// }


//Template Driven Forms
// userDetails:any;
// addDetails(val:NgForm){
//   console.log(val);
//   this.userDetails = val;
// }

//Template Driven Forms Validation (add NgIf in imports)


// Pass Data Parent to Child Component
// userName = "Harsh";

// onUserChange(user: string){
// this.userName = user;
// }

//Reuse component
// users = ['Harsh', 'Kapoor', 'Mohit', 'Sharama']

// Pass Data Child to Parent Component
// users: undefined|string[];
// handleUsers(users: string[]){
//   console.log(users);
//   this.users = users;
// }


//Pipes
// myname = "Harsh Kapoor"
// date = new Date()
// amount = 10

//Custom pipes


//Life cycle methods
// counter = 0;

// @ViewChild('admin') AdminComponent:any;

// constructor(){
//   afterRender(()=>{
//     console.log('afterRender', this.AdminComponent.counter);
//   })

//   afterNextRender(()=>{
//     console.log('afterNextRender', this.AdminComponent.counter);
    
//   })
// }


// updateCounter(){
//   this.counter++;
// }

//Services
// productDescription : {
//     name: string;
//     brand: string;
//     price: string;
// }[] | undefined

//without private
// productService: ProductService;
// constructor(productService: ProductService){
// this.productService = productService;
// }

// with private
// constructor(private productService: ProductService){

// }

// ngOnInit(){
//   this.productDescription = this.productService.getProductData();
//   console.log(this.productDescription);
  
// }


// Call API with Services
// productList: any;
// constructor(private productService : ProductService){

// }
// ngOnInit(){
//   this.productService.getProductList().subscribe((data:any)=>{
//     console.log(data);
//     this.productList = data.products;
//   })
// }


// JSON Server & API
// users : any

// constructor(private userService : UsersService){}

// ngOnInit(){
//   this.userService.getUsers().subscribe((data:any)=>{
//     this.users = data;
//     console.log(this.users);
    
//   })
// }


// Define datatype for api result
users : User[] = [];
selectedUser: User | undefined;

constructor(private userService : UsersService){}

ngOnInit(){
  this.getUser();
}

getUser(){
  this.userService.getUsers().subscribe((data:User[])=>{
    this.users = data;
    // console.log(this.users);
    
  })
}

addUser(user:User){
  if(!this.selectedUser){  //if selectedUser not exists

    this.userService.saveUsers(user).subscribe((data:User) =>{
      // console.log(data);
      if(data){
        this.getUser();
      }
      
    })
  }
  else{
    // console.log("updated user here",user);
    const userData = {...user, id:this.selectedUser.id} // ... is spread operator to extract whole user
    this.userService.updateUSer(userData).subscribe((data: User)=>{
        if(data){
        this.getUser();
      }
    })
  }
}


deleteUser(id:string){
  this.userService.deleteUser(id).subscribe((data:User)=>{
    console.log(data);
    if(data){
    this.getUser();
  }
  })
  
 }

selectUser(id:string){
  this.userService.getSelectedUser(id).subscribe((data:User)=>{
    console.log(data);
    this.selectedUser = data;
    
  })
  
}















































































}

