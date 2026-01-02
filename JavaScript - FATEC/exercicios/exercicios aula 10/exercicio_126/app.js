let array = [];

let tBody = document.getElementById("resposta")

function enviar() {
  let num_1 = Number(document.getElementById("num_01").value);

  let salario = "";

  if (num_1 <= 0) {
    alert("Erro");
    return;

  } else if (num_1 <= 1500.0) {

    salarioValor = (num_1 * 1.2).toFixed(2)
    salario = `<span style="color:green">${salarioValor}</span>`;

  } else if (num_1 <= 3000.0) {

    salarioValor = (num_1 * 1.1).toFixed(2)
    salario = `<span style="color:blue">${salarioValor}</span>`;

  } else {
    salarioValor = (num_1 * 1.05).toFixed(2)
    salario = `<span style="color:red">${salarioValor}</span>`;
  }

  ObjArray = {

    Salario: num_1,
    NovoSalario: salario,

  }

  array.push(ObjArray)


    tBody.innerHTML = ""

    for(let i = 0 ; i < array.length; i++){

        tBody.innerHTML += `
            <tr>
                <td>${array[i].Salario}</td>
                <td>${array[i].NovoSalario}</td>
            </tr>
        `

    }










}
