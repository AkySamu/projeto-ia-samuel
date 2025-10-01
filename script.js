document.addEventListener('DOMContentLoaded', function() {

    const formulario = document.querySelector('form');

    const feedbackMessage = document.getElementById('feedbackMessage');

    if (!formulario || !feedbackMessage) {
        console.error("Erro: Formulário ou elemento de feedback não encontrado no HTML.");
        return;
    }

    formulario.addEventListener('submit', function(event) {
        event.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        let isValid = true;
        let mensagem = '';

      
        if (nome === '') {
            isValid = false;
            mensagem += 'Por favor, preencha o campo Nome. ';
        }

    
        if (email === '' || !email.includes('@') || !email.includes('.')) {
            isValid = false;
            mensagem += 'Por favor, insira um Email válido. ';
        }

        
        if (isValid) {
            
            feedbackMessage.textContent = 'Obrigado! Seu formulário foi enviado com sucesso e iremos retornar em breve.';
            feedbackMessage.style.color = 'green'; 

           
            formulario.reset();

            
            console.log("Dados prontos para envio:", { nome, email });

        } else {
           
            feedbackMessage.textContent = 'Erro de preenchimento: ' + mensagem;
            feedbackMessage.style.color = 'red'; 
        }
    });

    const emailInput = document.getElementById('email');

    if (emailInput) {
        emailInput.addEventListener('input', function() {
            const currentEmail = emailInput.value.trim();
            const emailFeedback = document.getElementById('emailFeedback');

            if (!emailFeedback) return;

            if (currentEmail === '') {
                 emailFeedback.textContent = '';
            } else if (!currentEmail.includes('@') || !currentEmail.includes('.')) {
                emailFeedback.textContent = 'Email parece inválido.';
                emailFeedback.style.color = 'orange';
            } else {
                emailFeedback.textContent = 'Email OK.';
                emailFeedback.style.color = 'blue';
            }
        });
    }
});