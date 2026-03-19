// =============================================
// script.js — Equipamentos Senac
// =============================================

document.addEventListener('DOMContentLoaded', function () {

    // =============================================
    // BUSCA DE PRODUTOS EM TEMPO REAL
    // =============================================

    const campoBusca = document.getElementById('campoBusca');
    const semResultado = document.getElementById('semResultado');

    if (campoBusca) {
        campoBusca.addEventListener('input', function () {
            const termoBusca = campoBusca.value.toLowerCase();
            const cards = document.querySelectorAll('.card');
            let encontrou = false;

            cards.forEach(function (card) {
                const nome = card.querySelector('.card__nome').textContent.toLowerCase();

                if (nome.includes(termoBusca)) {
                    card.style.display = 'flex';
                    encontrou = true;
                } else {
                    card.style.display = 'none';
                }
            });

            // Mostra mensagem se nenhum produto for encontrado
            if (semResultado) {
                semResultado.style.display = encontrou ? 'none' : 'block';
            }
        });
    }

    // =============================================
    // VALIDAÇÃO DO FORMULÁRIO DE CADASTRO
    // =============================================

    const form = document.getElementById('formCadastro');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            limparErros();

            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const cpf = document.getElementById('cpf').value.trim();
            const telefone = document.getElementById('telefone').value.trim();
            const senha = document.getElementById('senha').value;
            const confirmarSenha = document.getElementById('confirmarSenha').value;

            let valido = true;

            if (nome === '') {
                mostrarErro('erroNome', 'Por favor, informe seu nome completo.');
                valido = false;
            }

            if (email === '') {
                mostrarErro('erroEmail', 'Por favor, informe seu e-mail.');
                valido = false;
            } else if (!email.includes('@') || !email.includes('.')) {
                mostrarErro('erroEmail', 'Informe um e-mail válido.');
                valido = false;
            }

            if (cpf === '') {
                mostrarErro('erroCpf', 'Por favor, informe seu CPF.');
                valido = false;
            } else if (cpf.length < 11) {
                mostrarErro('erroCpf', 'CPF inválido.');
                valido = false;
            }

            if (telefone === '') {
                mostrarErro('erroTelefone', 'Por favor, informe seu telefone.');
                valido = false;
            }

            if (senha === '') {
                mostrarErro('erroSenha', 'Por favor, crie uma senha.');
                valido = false;
            } else if (senha.length < 6) {
                mostrarErro('erroSenha', 'A senha deve ter no mínimo 6 caracteres.');
                valido = false;
            }

            if (confirmarSenha === '') {
                mostrarErro('erroConfirmarSenha', 'Por favor, confirme sua senha.');
                valido = false;
            } else if (senha !== confirmarSenha) {
                mostrarErro('erroConfirmarSenha', 'As senhas não coincidem.');
                valido = false;
            }

            if (valido) {
                alert('Cadastro realizado com sucesso! Bem-vindo(a)!');
                form.reset();
            }
        });
    }

    function mostrarErro(id, mensagem) {
        const campo = document.getElementById(id);
        if (campo) campo.textContent = mensagem;
    }

    function limparErros() {
        document.querySelectorAll('.form-erro').forEach(function (erro) {
            erro.textContent = '';
        });
    }

    // =============================================
    // BOTÃO COMPRAR — CONFIRMAÇÃO DE COMPRA
    // =============================================

    const botoes = document.querySelectorAll('.card__btn');

    botoes.forEach(function (botao) {
        botao.addEventListener('click', function (e) {

            // Só ativa confirmação se o botão for "Comprar"
            if (botao.textContent.trim() === 'Comprar') {
                e.preventDefault();

                const card = botao.closest('.card');
                const nomeProduto = card.querySelector('.card__nome').textContent;

                const confirmou = confirm('Deseja comprar:\n' + nomeProduto + '?');

                if (confirmou) {
                    alert('✅ Compra realizada com sucesso!\nEm breve entraremos em contato.');
                }
            }
        });
    });

});