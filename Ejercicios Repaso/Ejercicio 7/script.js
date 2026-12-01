


document.getElementById('btn').addEventListener('click', () => {
    let n1 = document.getElementById('userinput').value;
    let vocales = 0
    for(var i=0; i<n1.length ; i++){
        if(n1.charAt(i)=='A' || n1.charAt(i)=='a' || 
        n1.charAt(i)=='E' || n1.charAt(i)=='e' || 
        n1.charAt(i)=='I' || n1.charAt(i)=='i' || 
        n1.charAt(i)=='O' || n1.charAt(i)=='o' || 
        n1.charAt(i)=='U' || n1.charAt(i)=='u'){
            vocales+=1
        }
    }
    document.getElementById('resultado').textContent = 'Número de vocales es: ' + vocales;
});