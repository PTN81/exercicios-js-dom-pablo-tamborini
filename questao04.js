function validarFormulario() {
    var nome = document.getElementById('nome').value.trim();
    var cpf = document.getElementById('cpf').value.trim();
    var mensagem = document.getElementById('mensagem');
    
    if (nome === "" || cpf === "") {
        mensagem.style.color = "red";
        mensagem.innerText = "Os campos Nome e CPF são obrigatórios.";
        return;
    }

    var cpfValido = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/;
    if (!cpfValido.test(cpf)) {
        mensagem.style.color = "red";
        mensagem.innerText = "CPF inválido! Use o formato 000.000.000-00";
        return;
    }

    mensagem.style.color = "green";
    mensagem.innerText = "Cadastro validado com sucesso!";
}