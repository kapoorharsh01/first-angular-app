import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  // constructor() {
  //   console.log('product service');
    
  //  }

  //  getProductData(){
  //   return[
  //     {name:'Mobile', brand:'Apple', price:'1.5 lac'},
  //     {name:'Mobile', brand:'Samsung', price:'1 lac'},
  //     {name:'Fridge', brand:'LG', price:'2 lac'},
  //     {name:'AC', brand:'Daikin', price:'1.25 lac'}
  //   ]
  //  }

  constructor(private http : HttpClient){}

  getProductList(){
    const url = "https://dummyjson.com/products";

    return this.http.get(url);
  }
}
