let num_1 = parseFloat(prompt("Escolha o primeiro numero"))
let num_2 = parseFloat(prompt("Escolha o segundo numero"))

let soma = num_1 + num_2
let sub = num_1 - num_2
let mult = num_1 * num_2
let div = num_1 / num_2
let media = (num_1 + num_2) /2

document.getElementById('text1').innerHTML = `Os números digitados foram ${num_1}, ${num_2},`;
document.getElementById('text2').innerHTML = `A soma dos numeros  ${num_1}, ${num_2} é ${soma}`
document.getElementById('text3').innerHTML = `A subtração dos numeros ${num_1}, ${num_2} é ${sub}`
document.getElementById('text4').innerHTML = `A multiplicação dos numeros ${num_1}, ${num_2} é ${mult}`
document.getElementById('text5').innerHTML = `A divisão dos numeros ${num_1}, ${num_2} é ${div}`
document.getElementById('text6').innerHTML = `A media dos numeros ${num_1}, ${num_2} é ${media}`
