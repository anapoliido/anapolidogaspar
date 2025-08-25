document.getElementById("contactForm").addEventListener("submit", function(event) {
    // Previne o envio do formulário se a validação falhar
    event.preventDefault();
    
    // Obter os valores dos campos
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    // Validação simples dos campos
    if (name === "" || email === "" || message === "") {
        alert("Todos os campos são obrigatórios!");
        return;
    }

    // Validação do formato do email
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailPattern.test(email)) {
        alert("Por favor, insira um email válido.");
        return;
    }

    // Se a validação passar
    alert("Formulário enviado com sucesso!");
    // Aqui, normalmente você enviaria o formulário, mas como estamos apenas validando, vamos limpar os campos:
    document.getElementById("contactForm").reset();
});

