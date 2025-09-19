


//  function subscribe(){
// let months =+prompt("enter num of months");
// let cost =350;
// let value=months * cost;
// let discount =0;
// if(months >=6 && months<12){
// discount = (value *.1)+value;
// }else if( months>=12){
// discount = value *.15+value;
// }
// let val=0;
//  let training =confirm("are u need personal training");
//  if(training=true){
//     totprice=200+discount ;
//     tax=(totprice)*.14;
//     val=totprice+tax;
//     console.log("ur membership success and final prise :"+val)
//  }else {
//     totprice=discount ;
//   tax=(totprice)*.14;
//     val=totprice+tax;
//         console.log("ur membership success and final prise :"+val)

//  }
//  }


//////////////////////////////////////////




// function bill(){
//     let kwhprice=0;
//     let kwhcount =+prompt('enter numbers of kwh u had consume');
//     let price= 0;
    
//     if(kwhcount <= 100){
// kwhprice=.75;
// price=kwhprice*kwhcount;
// console.log("ur consumption is"+price)
//     }else if(kwhcount > 100){
// kwhprice=1.25;
// price=kwhprice*kwhcount;
// console.log("ur consumption is"+price)

//     }
// let totalprice=0;
//     let reciept =confirm("do need reciept?")
//     if(reciept=true){
//      totalprice=5+price;
//     }else if(reciept=false){
//      totalprice=price;
//     }
     
//     let tax =  totalprice * (14/100);
//     let val = tax + totalprice;
//     console.log("ur consuption value is:"+ val)

// }
  

///////////////////////////////////////





let phones=["iphone8","iphonexs","iphone16","iphone12"]
console.table(phones)

function edit(){

phones.splice(+prompt("please enter num of product"),1,prompt("enter edited"))
console.table(phones)
}

function del(){
    phones.splice(+prompt("please enter num of product u want to delete"),1)
console.table(phones)
}





