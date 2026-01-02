function enviar(){

let num_1 = Number(document.getElementById("nota_1").value);
let num_2 = Number(document.getElementById("nota_2").value);
let num_3 = Number(document.getElementById("nota_3").value);
let num_4 = Number(document.getElementById("nota_4").value);


    if (num_1 < 0 || num_1 > 10 || num_2 < 0 || num_2 > 10 || num_3 < 0 || num_3 > 10 || num_4 < 0 || num_4 > 10) {

         document.getElementById("resultado").innerHTML = "Erro: valores inválidos (0 a 10)";
         document.getElementById("resultado").style.color = "black";
        return;
    }

    
    let p1 = 3, p2 = 5, p3 = 6, p4 = 6;

    
    let media = (num_1*p1 + num_2*p2 + num_3*p3 + num_4*p4) / (p1+p2+p3+p4);

    
    if (media < 6) {
        document.getElementById("resultado").innerHTML = `Reprovado e sua media é: ${media.toFixed(2)}`;
        document.getElementById("resultado").style.color = "red";
    }

    if (media >= 6 && media < 7) {
        document.getElementById("resultado").innerHTML = `Recupereção se sua media é: ${media.toFixed(2)}`;
        document.getElementById("resultado").style.color = "orange";
    }

    if (media >= 7) {
        document.getElementById("resultado").innerHTML = `Aprovado e sua media é: ${media.toFixed(2)}`;
        document.getElementById("resultado").style.color = "green";
    }
}