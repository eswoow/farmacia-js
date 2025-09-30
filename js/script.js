function mostrarPromo(){
    let medicamento = document.getElementById("medicamento").value;
    let preco = document.getElementById("preco").value;
    let textPromo = document.getElementById("textPromo");
    let precoText = document.getElementById("precoText");

    let precoFinal = Math.floor(preco * 2);

    textPromo.innerHTML = `Promoção de ${medicamento}`;
    precoText.innerHTML = `Leve 2 por apenas R$ ${precoFinal},00`;
}