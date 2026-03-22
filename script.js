/**
 * Lógica de validação do formulário de contato
 * Impede o envio com campos vazios ou e-mail mal formatado
 */

// Seleção do elemento de formulário via DOM
const formulario = document.getElementById('meu-formulario');

// Adição de ouvinte de evento para a submissão
formulario.addEventListener('submit', function(event) {
    // Previne o comportamento padrão de recarregamento da página
    event.preventDefault();

    // Captura dos valores inseridos pelo usuário
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Validação de campos obrigatórios
    if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return; 
    }

    // Validação básica de formato de e-mail
    if (!email.includes('@') || !email.includes('.')) {
        alert('Por favor, insira um endereço de e-mail válido.');
        return;
    }

    // Simulação de sucesso no envio
    alert('Mensagem enviada com sucesso! Agradeço o contato.');

    // Limpeza dos campos após a submissão bem-sucedida
    formulario.reset();
});