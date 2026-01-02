let gorjeta = parseFloat(prompt('Valor da conta'))
let porcentagem = 10

let resultado = (gorjeta * porcentagem) / 100                      //codigo para calcular porcentagem //

console.log('O valor da conta deu: ' + gorjeta)
console.log('O valor da gorjeta vai ser: ' + resultado)



document.getElementById('text').innerHTML = `O valor da conta foi de: ${gorjeta} <br> O valor de 10% da gorjeta sera de: ${resultado}`
