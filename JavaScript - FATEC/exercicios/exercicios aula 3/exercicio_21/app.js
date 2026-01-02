let num_1s = parseFloat(prompt('Quantidade de sorvetes'))

let preço = 7

mult = num_1s * preço


console.log('Quantidade de Sorvete: ' + num_1s) 
console.log('Preço do sorvete: ' + preço) 
console.log('Valor arrecadado: ' + mult)

document.getElementById('sorvetes').innerHTML = `Quantidade de sorvetes vendidos: ${num_1s} <br> Preço do sorvete: ${preço} <br> Valor arrecadado com as vendas de sorvetes: ${mult}`