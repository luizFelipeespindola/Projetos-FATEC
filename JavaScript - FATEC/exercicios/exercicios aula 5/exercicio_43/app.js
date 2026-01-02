function energia(){
    let energiaQui = document.getElementById("quilowatts").value

    let valorQui = parseFloat(1518 / 7) / 100

    let pagar = (energiaQui * valorQui).toFixed(2)

    let desconto = (pagar * 0.9).toFixed(2)


    document.getElementById("resposta").innerHTML = `O valor a ser pago sera de: ${pagar}<br> O valor com desconto de 10% sera de: ${desconto}`


}