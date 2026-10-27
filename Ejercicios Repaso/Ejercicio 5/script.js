// Create an Array

// Create an Array
let n1 = parseFloat(prompt("Ponga un número para averiguar si es par o impar: ","0"));
let r= n1%2;
if(n1==NaN){
    alert ("No es un número");
}
if(r==1){
    alert ("El número " + n1 + " es impar");
}
else if(r==0){
    alert ("El número " + n1 + " es par");
}
else{
    alert ("El número " + n1 + " tiene decimales");
}



document.getElementById('btn').addEventListener('click', () => {
    document.getElementById('greeting').textContent = 'You clicked!';
});