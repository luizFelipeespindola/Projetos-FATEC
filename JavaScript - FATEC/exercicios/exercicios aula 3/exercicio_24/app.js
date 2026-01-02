let num_1 = parseFloat(prompt('Valor do lanche'))
let num_2 = parseFloat(prompt("Valor economizado"))

let lanche = num_1
let economizado = num_2
let sub = lanche - economizado

// Garante que nunca seja negativo
let falta = Math.max(sub, 0)

console.log('Valor do lanche: '+ num_1)
console.log('Valor economizado: '+ num_2)
console.log('valor necessario para comprar o lanche : ' + falta)


document.getElementById('text').innerHTML = `Valor do lanche ${num_1} <br> Valor economizado para comprar o lanche ${num_2} <br> Valor que falta para comprar o lanche: ${falta}`