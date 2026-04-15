import { Component, ElementRef,  OnInit, ViewChild } from "@angular/core";


@Component({
     selector : 'app-product',
    templateUrl : './product.component.html',
      styleUrls : ['./product.component.scss']
    
})

export class ProductComponent implements OnInit {
  isFormValid : boolean = false
product_name : string ="Samsung";
product_id : string='123';
demoHtml : string = `<p class="alert alert-info"> I Love <strong>Angular</strong></p>`
imgSrc : string =`https://assets.bacancytechnology.com/qanda/wp-content/uploads/2024/06/13043442/Redirect-to-Another-Page-in-AngularJS-1024x586.png`

searchValue :string= ''


@ViewChild ('product')
 product!:ElementRef


ngOnInit(): void {
setTimeout (()=> {
  this .isFormValid=true
  },3000)

}

// onSearch(ele: HTMLInputElement) : void{
// // console.log(ele);
// console.log(ele.value);
// this.searchValue = ele.value


//   //input type controle chaiya ts file me
// }

// onSearch(eve:Event){
//   let val = (eve.target as HTMLInputElement).value
// console.log(val);

// }

onSearch(){
console.log(this.product.nativeElement.value);
this.searchValue=this.product.nativeElement.value
}
}