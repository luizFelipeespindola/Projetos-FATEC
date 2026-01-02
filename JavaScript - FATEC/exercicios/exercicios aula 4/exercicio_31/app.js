let num_1 = parseFloat(prompt("Digite o numero para saber sua raiz quadrada"))

let raizQ = Math.sqrt(num_1,2)

//console.log(raizQ)//

document.getElementById('text').innerHTML = `A raiz quadrada do numero ${num_1} é ${raizQ}.`
