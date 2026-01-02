let flores = parseFloat(prompt('Quantidade de flores plantadas no primeiro dia'))



let dia_1 = flores
let dia_2 = flores * 2
let dia_3 = flores * 3
let dia_4 = flores * 4
let dia_5 = flores * 5
let soma = dia_1 + dia_2 + dia_3 + dia_4 + dia_5

console.log('Quantidade de flores plantadas no primeiro dia: ' + dia_1)
console.log('Quantidade de flores plantadas no segundo dia: ' + dia_2)
console.log('Quantidade de flores plantadas no terceiro dia: ' + dia_3)
console.log('Quantidade de flores plantadas no quarto dia: ' + dia_4)
console.log('Quantidade de flores plantadas no quinta dia: ' + dia_5)
console.log('Quantidade de flores plantas nesses cinco dias: ' + soma)


document.getElementById('text').innerHTML = `Quantidade de flores plantadas no primiero dia: ${dia_1} <br> Quantidade de flores plantadas no segundo dia: ${dia_2} <br> Quantidade de flores plantadas no terceiro dia: ${dia_3} <br> Quantidade de flores plantadas no quarto dia: ${dia_4} <br> Quantidade de flores plantadas no quinto dia: ${dia_5} <br> Quantidade de flores plantadas nesses cinco dias ${soma}`