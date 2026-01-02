let num_1 = parseFloat(prompt("Digite o valor do raio"))

const PI = 3.14

//area

let raio = Math.pow(num_1,2)
let area = 4 * PI * raio

//volume

let raioV = Math.pow(num_1,3)
let volume = (4 * PI * raioV) / 3


document.getElementById("text").innerHTML = ` A area da esfera é: ${area} <br> O volume da esfera é: ${volume}`