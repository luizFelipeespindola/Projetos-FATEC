let num_1 = parseFloat(prompt("Digite o primeiro numero"))
let num_2 = parseFloat(prompt("Digite o segundo numero"))
let num_3 = parseFloat(prompt("Digite o terceiro numero"))
let num_4 = parseFloat(prompt("Digite o quarto numero"))

let somaPe = 1 + 2 + 3 + 4


let mediaPo = (num_1 * 1 + num_2 * 2 + num_3 * 3 + num_4 * 4) / somaPe

document.getElementById("text").innerHTML = ` A media ponderada dos numeroes escolhidos é: ${mediaPo}`