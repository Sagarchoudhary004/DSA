let num = 123;
let n = num;
let output = 0;
while (n > 0) {
  let lastdigit = n % 10; // this print the last number

  n = Math.floor(n / 10); // this is remove the last number 123 => 12 => 1 => 0

  output = output * 10 + lastdigit; // 0*10+ 3 =>3
                                    //3*10+2=>32
                                    //32*10+1=>321
}
console.log(output);
