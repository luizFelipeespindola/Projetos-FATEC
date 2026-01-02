let num_1s = parseFloat(prompt('Quantidade de sorvetes de baunilha vendidos'))
let num_2s = parseFloat(prompt('Quantidade de sorvetes de chocolate vendidos'))

let preço_1 = 5
let preço_2 = 6
let mult_1 = num_1s * preço_1
let mult_2 = num_2s * preço_2
let valor = mult_1 + mult_2

console.log('Sorvetes de baunilha vendidos: ' + num_1s)
console.log('Sorvetes de chocolate vendidos: '+ num_2s) 
console.log('Valor do sorvete de baunilha: '+ preço_1) 
console.log('Valor do sorvete de chocolate: '+ preço_2) 
console.log('Valor arrecadado com as vendas dos sorvetes: '+ valor)



document.getElementById('texto').innerHTML = `Valor do sorvete de baunilha: ${preço_1} <br> Valor do sorvete de chocolate: ${preço_2} <br> Sovere de baunilha vendidos: ${num_1s} <br> Sorvete de chocolate vendidos: ${num_2s} <br> Valor arrecadado com a venda dos sorvetes: ${valor}`