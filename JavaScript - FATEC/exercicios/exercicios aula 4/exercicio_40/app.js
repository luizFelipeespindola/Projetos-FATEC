let raio = parseFloat(prompt("Valor do raio"))
let altura = parseFloat(prompt("Valor da altura"))

let areaBs = Math.PI * Math.pow(raio,2)
let volume = areaBs * altura


document.getElementById("text").innerHTML = `O volume do cilindro é: ${volume}`