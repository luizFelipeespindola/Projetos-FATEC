function verificarParImpar() {
    let n = Number(document.getElementById("numero").value);

 
    if (n <= 0) {
        document.getElementById("resultado").innerHTML = "Erro: o número deve ser maior que zero!";
       
        return;
    }

  
    if (n % 2 === 0) {
        document.getElementById("resultado").innerHTML = `O número ${n} é Par`;
       
    }

    if (n % 2 !== 0) {
        document.getElementById("resultado").innerHTML = `O número ${n} é Ímpar`;
        
    }
}