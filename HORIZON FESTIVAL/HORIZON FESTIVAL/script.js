
/* =================================
   HORIZON FESTIVAL
   FUNCIONALIDADES JAVASCRIPT
================================= */

// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    const aberto = navMenu.classList.contains("active");

    menuToggle.textContent = aberto ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", aberto);

});

// Fechar menu ao clicar em um link

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// =================================
// CADASTRO DE PARTICIPANTES
// =================================

const registrationForm = document.getElementById("registrationForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

const formMessage = document.getElementById("formMessage");


// Buscar inscritos salvos no navegador

function obterInscritos() {

    const dados = localStorage.getItem("horizonInscritos");

    return dados ? JSON.parse(dados) : [];

}


// Validar formato do e-mail

function validarEmail(email) {

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return formatoEmail.test(email);

}


// Exibir mensagem para o usuário

function mostrarMensagem(mensagem, tipo) {

    formMessage.textContent = mensagem;

    formMessage.className = "form-message " + tipo;

}


// Realizar cadastro

registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = nameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();


    // Verificar campos vazios

    if (nome === "" || email === "") {

        mostrarMensagem(
            "Por favor, preencha todos os campos.",
            "error"
        );

        return;

    }


    // Verificar formato do e-mail

    if (!validarEmail(email)) {

        mostrarMensagem(
            "Digite um endereço de e-mail válido.",
            "error"
        );

        return;

    }


    // Recuperar os inscritos

    const inscritos = obterInscritos();


    // Verificar se o e-mail já está cadastrado

    const emailExiste = inscritos.some(inscrito =>
        inscrito.email === email
    );

    if (emailExiste) {

        mostrarMensagem(
            "Este e-mail já está cadastrado!",
            "error"
        );

        return;

    }


    // Criar novo participante

    const novoInscrito = {

        nome: nome,
        email: email,
        dataCadastro: new Date().toLocaleString("pt-BR")

    };


    // Adicionar participante à lista

    inscritos.push(novoInscrito);


    // Salvar os dados em formato JSON

    localStorage.setItem(
        "horizonInscritos",
        JSON.stringify(inscritos)
    );


    // Confirmar cadastro

    mostrarMensagem(
        "Cadastro realizado com sucesso! Bem-vindo ao HORIZON FESTIVAL!",
        "success"
    );


    // Limpar formulário

    registrationForm.reset();

});
