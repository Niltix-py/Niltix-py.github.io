const EMAIL_REGEX = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

function validarCampoTexto(valor) {
    return valor.trim() !== '' && valor.length >= 3 && valor.length <= 50;
}

function validarEmail(email) {
    return EMAIL_REGEX.test(email);
}

function validarIdade(idadeStr) {
    const idade = parseInt(idadeStr);
    return !isNaN(idade) && idade > 0 && idade < 120;
}

function exibirErro(idCampo, mensagem) {
    const inputElement = document.getElementById(idCampo);
    const erroElement = document.getElementById(`erro-${idCampo}`);
    
    inputElement.classList.add('invalid');
    erroElement.textContent = mensagem;
}

function limparErro(idCampo) {
    const inputElement = document.getElementById(idCampo);
    const erroElement = document.getElementById(`erro-${idCampo}`);
    
    inputElement.classList.remove('invalid');
    erroElement.textContent = '';
}

function submeterFormulario(event) {
    event.preventDefault();

    const nomeInput = document.getElementById('nome');
    const sobrenomeInput = document.getElementById('sobrenome');
    const emailInput = document.getElementById('email');
    const idadeInput = document.getElementById('idade');

    let valido = true;
    
    limparErro('nome');
    limparErro('sobrenome');
    limparErro('email');
    limparErro('idade');

    if (!validarCampoTexto(nomeInput.value)) {
        exibirErro('nome', 'Nome deve ter 3 a 50 caracteres.');
        valido = false;
    }
    
    if (!validarCampoTexto(sobrenomeInput.value)) {
        exibirErro('sobrenome', 'Sobrenome deve ter 3 a 50 caracteres.');
        valido = false;
    }
    
    if (!validarEmail(emailInput.value)) {
        exibirErro('email', 'Email inválido.');
        valido = false;
    }

    if (!validarIdade(idadeInput.value)) {
        exibirErro('idade', 'Idade deve ser um número entre 1 e 119.');
        valido = false;
    }
    
    if (valido) {
        const dadosUsuario = {
            nome: nomeInput.value,
            sobrenome: sobrenomeInput.value,
            email: emailInput.value,
            idade: parseInt(idadeInput.value)
        };

        localStorage.setItem('dadosParaConfirmacao', JSON.stringify(dadosUsuario));
        window.location.href = 'confirmation.html';
        
    }
}

function carregarDadosConfirmacao() {
    const dadosJSON = localStorage.getItem('dadosParaConfirmacao');
    const container = document.getElementById('dadosContainer');
    
    if (dadosJSON) {
        const dados = JSON.parse(dadosJSON);
        
        container.innerHTML = `
            <p><strong>Nome:</strong> ${dados.nome}</p>
            <p><strong>Sobrenome:</strong> ${dados.sobrenome}</p>
            <p><strong>Email:</strong> ${dados.email}</p>
            <p><strong>Idade:</strong> ${dados.idade} anos</p>
        `;
        
        localStorage.setItem('dadosFinais', dadosJSON);

    } else {
        container.innerHTML = `<p class="error-message">Nenhum dado para confirmar. <a href="form.html">Clique aqui para preencher.</a></p>`;
    }
}

function confirmarDados() {
    window.location.href = 'index.html';
    alert("Dados salvos e confirmados! Retornando à página inicial.");
    
    localStorage.removeItem('dadosParaConfirmacao'); 
}

function editarDados() {
    window.location.href = 'form.html';
}

if (window.location.pathname.endsWith('confirmation.html')) {
    window.onload = carregarDadosConfirmacao;
}