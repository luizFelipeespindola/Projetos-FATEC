let num_1 = parseFloat(prompt('Digite a largura do retangulo'))
let num_2 = parseFloat(prompt('Digite a altura do retangulo'))

let mult = num_1 * num_2
let soma = num_1 + num_1 + num_2 +num_2

document.getElementById('text').innerHTML = ('A area do retangulo é:') + mult
document.getElementById('text1').innerHTML = ('O perimetro do retangulo é: ') + soma