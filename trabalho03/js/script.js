const formulario = document.getElementById('formCadastro');
const mensagem = document.getElementById('mensagem');

const cnpj = document.getElementById('cnpj');
cnpj.addEventListener('input', function () {
    let numero = this.value.replace(/\D/g, '').slice(0, 14);
    numero = numero.replace(/^(\d{2})(\d)/, '$1.$2');
    numero = numero.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
    numero = numero.replace(/\.(\d{3})(\d)/, '.$1/$2');
    numero = numero.replace(/(\d{4})(\d)/, '$1-$2');
    this.value = numero;
});
const cep = document.getElementById('cep');
cep.addEventListener('input', function () {
    let numero = this.value.replace(/\D/g, '').slice(0, 8);
    if (numero.length > 5) {
        numero = numero.slice(0, 5) + '-' + numero.slice(5);
    }
    this.value = numero;
});

formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    formulario.classList.add('was-validated');

    if (!formulario.checkValidity()) {
        mensagem.classList.add('d-none');
        return;
    }

    const dados = Object.fromEntries(new FormData(formulario).entries());
    dados.receberEmails = document.getElementById('receberEmails').checked;

    try {
        localStorage.setItem('trabalho03Cadastro', JSON.stringify(dados));
        mensagem.textContent = 'Cadastro salvo neste navegador com sucesso!';
        mensagem.classList.remove('d-none');
    } catch (erro) {
        mensagem.textContent = 'Formulário validado. Não foi possível salvar os dados neste navegador.';
        mensagem.classList.remove('d-none');
        mensagem.classList.remove('alert-success');
        mensagem.classList.add('alert-warning');
    }
});
