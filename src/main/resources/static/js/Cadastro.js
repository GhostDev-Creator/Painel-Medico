const REGISTRO_URL = 'http://localhost:8080/auth/cadastrar';

document.getElementById('formCadastro').addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        alert('As senhas digitadas não coincidem!');
        return;
    }

    const novoProfissional = {
        username: username,
        password: password
    };

    try {
        const resposta = await fetch(REGISTRO_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoProfissional)
        });

        if (resposta.ok) {
            alert('Cadastro de profissional realizado! Agora você pode fazer login.');
            window.location.href = 'index.html';
        } else {
            const msg = await resposta.text();
            alert(msg || 'Erro ao realizar cadastro.');
        }
    } catch (error) {
        console.error(error);
        alert('Erro ao conectar com o servidor.');
    }
});

document.getElementById('btnVoltar').addEventListener('click', () => {
    window.location.href = 'index.html';
});