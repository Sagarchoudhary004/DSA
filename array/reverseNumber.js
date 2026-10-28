let num = 123
let n = num
let output =0
 while(n>0){

    let lastdigit= n%10
  
    n= Math.floor(n/10)
    output= (output*10)+lastdigit

 }
    console.log(output);
 
