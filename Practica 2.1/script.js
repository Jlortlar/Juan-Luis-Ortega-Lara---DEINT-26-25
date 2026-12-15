


document.getElementById('btn').addEventListener('click', () => {
    let n1 = parseFloat(document.getElementById('userinput1').value);
    let n2 = parseFloat(document.getElementById('userinput2').value);
    let rn=n1
    if(isNaN(n1)){
        document.getElementById('resultado').textContent = 'No es un número';
    }
    else if(isNaN(n2)){
        document.getElementById('resultado').textContent = 'No es un número';
    }
    else if(n1>n2){
        rn=Math.floor(Math.random()*(n1-n2))+n2;
        document.getElementById('resultado').textContent = ""+(rn);
    }
    else if(n2>n1){
        rn=Math.floor(Math.random()*(n2-n1))+n1;
        document.getElementById('resultado').textContent = ""+(rn);
    }
    else{
        document.getElementById('resultado').textContent = ""+(n1);
    }
});