
document.getElementById('btn').addEventListener('click', () => {
    let n1 = parseFloat(document.getElementById('userinput').value);
    let r= n1%2;
    if(isNaN(n1)){
        document.getElementById('resultado').textContent = 'No es un número';
    }
    else if(r==1){
        document.getElementById('resultado').textContent = "El número " + n1 + " es impar";
    }
    else if(r==0){
        document.getElementById('resultado').textContent = "El número " + n1 + " es par";
    }
    else{
        document.getElementById('resultado').textContent = "El número " + n1 + " tiene decimales";
    }
});