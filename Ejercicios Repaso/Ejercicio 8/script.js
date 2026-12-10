


document.getElementById('btn').addEventListener('click', () => {
    let n1 = parseInt(document.getElementById('userinput').value);
    let n2 = parseInt(document.getElementById('userinput').value);
    let rn=0

    if(n1==NaN || n2==Nan){
        document.getElementById('resultado').textContent = 'No es válido';
    }
    if(n1>n2){
        rn=Math.floor(Math.random*(n1-n2))+n2;
    }
    else if(n2>n1){
        rn=Math.floor(Math.random*(n2-n1))+n1;
    }
    else{
        document.getElementById('resultado').textContent = 'No es válido';
    }
});