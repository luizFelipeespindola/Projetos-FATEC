let num_1 = parseFloat(prompt('Digite o Primeiro Numero'))


let sucessor = num_1 + 1
let antecessor = num_1 - 1


document.getElementById('text').innerHTML = `O numero digitado foi: ${num_1}  ,seu sucessor é ${sucessor}   e seu antecessor é ${antecessor}`