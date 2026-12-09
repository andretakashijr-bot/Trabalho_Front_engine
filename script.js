const form = document.getElementById("formulario");

const nome = document.getElementById("nome");
const email = document.getElementById("email");
const dia = document.getElementById("dia");

const confirmacao = document.getElementById("confirm");

const usuarios = [];

class Usuario {
    constructor (nome, email, dia) {
        this.nome = nome;
        this.email = email;
        this.dia = dia;
    }

    exibirInformacoes() {
        console.log("Nome: " + this.nome);
        console.log("Email: " + this.email);
        console.log("Dia de preferência: " + this.dia);
    }
}

nome.addEventListener("focus", () => {
    confirmacao.textContent = "";
})

email.addEventListener("focus", () => {
    confirmacao.textContent = "";
})

dia.addEventListener("focus", () => {
    confirmacao.textContent = "";
})

form.addEventListener("submit", function(event) {
    event.preventDefault();

    usuarios.push(new Usuario(nome.value, email.value, dia.value));
    usuarios.at(-1).exibirInformacoes();

    confirmacao.textContent = "Formulário enviado com sucesso!";
    
    form.reset();
})
