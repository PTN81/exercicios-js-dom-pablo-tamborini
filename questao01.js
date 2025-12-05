function inserirTitulo() {
    const titulo = document.getElementById("titulo");
    const txtDigitado = document.getElementById("txt-titulo").value;
    
    titulo.innerText = txtDigitado;
    titulo.style.color = 'blue';

}

