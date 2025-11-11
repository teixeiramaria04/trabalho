const tagnome = document.querySelector("#nome");
const tagemail = document.querySelector("#email");
const tagsenha = document.querySelector("#senha");
const btnCadastro = document.querySelector("#Cadastro");

const loginemail = document.querySelector("#emaillogin");
const loginsenha = document.querySelector("#senhalogin");
const btnlogin = document.querySelector("#login");

const btnQuiz = document.querySelector("#quiz");
const btnSair = document.querySelector("#sair");

let cadastro = JSON.parse(localStorage.getItem("usuario")) || [];
let usuariologado = JSON.parse(localStorage.getItem("usuariologado")) || null;

// Redireciona para home se já estiver logado
if (window.location.pathname.endsWith("index.html") && usuariologado) {
    window.location.href = "home.html";
}

if (window.location.pathname.endsWith("index.html")) {
    btnCadastro.addEventListener("click", function () {
        const nome = tagnome.value.trim();
        const email = tagemail.value.trim();
        const senha = tagsenha.value.trim();

        // Verifica se todos os campos estão preenchidos
        if (nome === "" || email === "" || senha === "") {
            alert("Preencha todos os campos!");
            return;
        }

        // Verifica se o email já está cadastrado
        const jaExiste = cadastro.some(function (usuario) {
            return usuario.emaillist === email;
        });

        if (jaExiste) {
            alert("Este e-mail já está cadastrado!");
            return;
        }

        const usuario = { nomelist: nome, emaillist: email, senhalist: senha };
        cadastro.push(usuario);
        localStorage.setItem("usuario", JSON.stringify(cadastro));
        alert("Usuário cadastrado com sucesso!");
        tagnome.value = "";
        tagemail.value = "";
        tagsenha.value = "";
    });

    btnlogin.addEventListener("click", function () {
        const emailogin = loginemail.value.trim();
        const senhalogin = loginsenha.value.trim();

        // Verifica se todos os campos estão preenchidos
        if (emailogin === "" || senhalogin === "") {
            alert("Preencha todos os campos!");
            return;
        }

        // Busca usuário cadastrado
        const existe = cadastro.find(function (usuario) {
            return usuario.emaillist === emailogin && usuario.senhalist === senhalogin;
        });

        if (existe) {
            alert("Login realizado com sucesso!");
            usuariologado = { nome: existe.nomelist, email: existe.emaillist };
            localStorage.setItem("usuariologado", JSON.stringify(usuariologado));
            window.location.href = "home.html";
        } else {
            alert("Email ou senha incorretos!");
        }

        loginemail.value = "";
        loginsenha.value = "";
    });
}

if (window.location.pathname.endsWith("home.html")) {
    btnSair.addEventListener("click", function () {
        usuariologado = null;
        localStorage.removeItem("usuariologado");
        window.location.href = "index.html";
    });

    btnQuiz.addEventListener("click", function () {
        window.location.href = "quiz.html";
    });
}