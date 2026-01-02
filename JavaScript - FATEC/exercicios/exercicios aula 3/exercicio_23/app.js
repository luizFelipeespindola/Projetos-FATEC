let num_1 = parseFloat(prompt('Valor da mesada'))
let num_2 = parseFloat(prompt("Vaor que deseja economizar"))


let mesada = num_1
let economizar = num_2
let sobrar = num_1 - num_2


console.log('Valor da mesada: ' + mesada)
console.log('Valor que deseja economizar: ' + economizar)
console.log('Valor que vai sobrar: '+ sobrar)


document.getElementById('text').innerHTML = `Valor da mesada: ${mesada} <br> Valor que deseja economizar: ${economizar} <br> Valor que vai sobrar: ${sobrar}`