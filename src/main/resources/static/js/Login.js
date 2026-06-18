const AUTH_URL = 'http://localhost:8080/auth/login';

document.getElementById('formLogin').addEventListener('submit', async (e) => {
    e.preventDefault();

    const dadosLogin = {
        username: document.getElementById('username').value,
        password: document.getElementById('password').value
    };

    try {
        const resposta = await fetch(AUTH_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosLogin)
        });

        if (resposta.ok) {
            const dados = await resposta.json();
            localStorage.setItem('token', dados.token);
            window.location.href = 'CadastroPacientes.html';
        } else {
            alert('Credenciais de profissional inválidas.');
        }
    } catch (error) {
        console.error('Erro na conexão:', error);
        alert('Não foi possível conectar ao servidor.');
    }
});