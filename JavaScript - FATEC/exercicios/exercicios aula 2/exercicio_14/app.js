let num_1 = parseFloat(prompt('Digite o Primeiro Numero'))
let num_2 = parseFloat(prompt('Digite o Segundo Numero'))

let soma = num_1 + 1
let sub = num_2 - 1


document.getElementById("text").innerHTML = 'O primeiro numero escolhido foi: ' + num_1
document.getElementById("text1").innerHTML = 'O segundo numero escolhido foi: ' + num_2
document.getElementById("text2").innerHTML = 'O valor com acrescimo de 1 foi: ' + soma
document.getElementById("text3").innerHTML = 'O valor com decrescimo de 1 foi: ' + sub
