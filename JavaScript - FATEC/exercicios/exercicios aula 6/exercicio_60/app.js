function calcularTriangulo() {
    let c1 = Number(document.getElementById("cateto1").value);
    let c2 = Number(document.getElementById("cateto2").value);

  
    if (c1 <= 0 || c2 <= 0) {
        document.getElementById("resultado").innerHTML = "Erro: os catetos devem ser positivos!";
        document.getElementById("resultado").style.color = "red";
        return;
    }

   
    let area = (c1 * c2) / 2;

   
    let hipotenusa = Math.sqrt(c1 * c1 + c2 * c2);

   
    document.getElementById("resultado").innerHTML = 
        `Área: ${area.toFixed(2)} <br> Hipotenusa: ${hipotenusa.toFixed(2)}`;
    document.getElementById("resultado").style.color = "blue";
}