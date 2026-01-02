let ladoA = parseFloat(prompt("O lado do A do paralelepipedo é:"))
let ladoB = parseFloat(prompt("O lado do B do paralelepipedo é:"))
let ladoC = parseFloat(prompt("O lado do C do paralelepipedo é:"))


let volume = ladoA * ladoB * ladoC

document.getElementById("text").innerHTML = `O volume do paralelepipedo é: ${volume}`