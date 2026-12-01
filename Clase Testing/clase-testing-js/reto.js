// 🎮 RETO FINAL: FizzBuzz
function fizzBuzz(n) { 
    if(n==NaN || n==0 || n <1 || n%1 !=0) throw('El argumento debe ser un número entero positivo');
    r=""
    if(n%3==0) r+="Fizz"
    if(n%5==0) r+="Buzz"
    if(r=="") r+=n;
    return r
}
module.exports = { fizzBuzz };
