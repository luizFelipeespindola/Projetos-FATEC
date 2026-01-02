let num_1 = parseFloat(prompt("Valor da base"))
let num_2 = parseFloat(prompt("Valor da altura"))
let num_3 = parseFloat(prompt("Valor da altura do prisma"))

let area = ( num_1 * num_2) / 2 
let volume = area * num_3


document.getElementById("text").innerHTML = `O do volume do prisma é: ${volume}`