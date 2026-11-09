// Create an Array

// Create an Array
function fibonacci (x){
    if(x==0){
        return 1;
    }
    else if (x==1){
        return 1;
    }
    else if (x>1){
        return (fibonacci(x-2)+fibonacci(x-1));
    }
    else{
        return 0;
        console.log("Error, no es un número entero positivo.")
    }
    
}


let x = parseInt(prompt("Introduce un número entero y positivo para obtener el número de la serie de Fibonacci: "));
let y= fibonacci(x);
if(y==0){
    alert("Por favor, un número entero positivo");
}
else{
    alert ("El número " + x + " de la serie de Fibonacci es: " + y);
}


document.getElementById('miboton').addEventListener('click', () => {
    let x = parseInt(prompt("Introduce un número entero y positivo para obtener el número de la serie de Fibonacci: "));
    let y= fibonacci(x);
    if(y==0){
        alert("Por favor, un número entero positivo");
    }
    else{
        alert ("El número " + x + " de la serie de Fibonacci es: " + y);
    }
});