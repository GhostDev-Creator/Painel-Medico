const URL = 'http://localhost:8080/pacientes';

const token = localStorage.getItem('token');

if (!token) {
    alert('Acesso restrito a profissionais logados.');
    window.location.href = 'index.html';
}

document.getElementById('btnSair').addEventListener('click', () => {
    localStorage.removeItem('token');
    window.location.href = 'index.html';
});

function obterHeadersAutenticados() {
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
}

document.getElementById('cep').addEventListener('blur', async (e) => {
    const cep = e.target.value.replace(/\D/g, '');
    if (cep.length !== 8) return;

    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await resposta.json();
        if (dados.erro) {
            alert('CEP não localizado.');
            return;
        }
        document.getElementById('rua').value = dados.logradouro;
        document.getElementById('bairro').value = dados.bairro;
        document.getElementById('cidade').value = dados.localidade;
        document.getElementById('estado').value = dados.uf;
    } catch (error) {
        console.error('Erro na API ViaCEP:', error);
    }
});

// READ: Listar Pacientes
async function listar(pacientesDados = null) {
    if (pacientesDados) {
        renderizarTabela(pacientesDados);
        return;
    }

    try {
        const resposta = await fetch(URL, {
            method: 'GET',
            headers: obterHeadersAutenticados()
        });

        if (resposta.status === 403 || resposta.status === 401) {
            alert('Sessão expirada. Faça login novamente.');
            localStorage.removeItem('token');
            window.location.href = 'index.html';
            return;
        }

        const pacientes = await resposta.json();
        renderizarTabela(pacientes);
    } catch (error) {
        console.error("Erro ao listar:", error);
    }
}

function renderizarTabela(pacientes) {
    const tabelaCorpo = document.getElementById('listaPacientes');
    tabelaCorpo.innerHTML = '';

    pacientes.forEach(paciente => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${paciente.id}</td>
            <td><strong>${paciente.nome}</strong></td>
            <td>${paciente.cpf}</td>
            <td>${paciente.telefone}</td>
            <td>${paciente.cep}</td>
            <td>${paciente.cidade}/${paciente.estado}</td>
            <td>
                <button class="btn-action" style="background:#ffc107; border:none;" id="edit-${paciente.id}">Editar</button>
                <button class="btn-action" style="background:#dc3545; color:white; border:none;" id="del-${paciente.id}">Excluir</button>
            </td>
        `;
        tabelaCorpo.appendChild(tr);

        document.getElementById(`edit-${paciente.id}`).onclick = () => prepararEdicao(paciente);
        document.getElementById(`del-${paciente.id}`).onclick = () => excluir(paciente.id);
    });
}

document.getElementById('formPaciente').addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('pacienteId').value;
    const numeroInput = document.getElementById('numero').value;

    const paciente = {
        nome: document.getElementById('nome').value,
        cpf: document.getElementById('cpf').value,
        telefone: document.getElementById('telefone').value,
        cep: document.getElementById('cep').value,
        rua: document.getElementById('rua').value,
        bairro: document.getElementById('bairro').value,
        cidade: document.getElementById('cidade').value,
        estado: document.getElementById('estado').value,
        numero: parseInt(numeroInput, 10) || 0
    };

    const metodo = id ? 'PUT' : 'POST';
    const sufixo = id ? `/${id}` : '';

    try {
        const resposta = await fetch(URL + sufixo, {
            method: metodo,
            headers: obterHeadersAutenticados(),
            body: JSON.stringify(paciente)
        });

        if (resposta.ok) {
            alert(id ? 'Dados do paciente alterados!' : 'Novo paciente registrado com sucesso!');
            limpar();
            listar();
        } else {
            alert('Falha na operação de salvamento.');
        }
    } catch (error) {
        console.error(error);
    }
});

async function excluir(id) {
    if (confirm("Deseja mesmo remover a ficha deste paciente?")) {
        try {
            const resposta = await fetch(`${URL}/${id}`, {
                method: 'DELETE',
                headers: obterHeadersAutenticados()
            });
            if (resposta.ok) listar();
        } catch (error) {
            console.error(error);
        }
    }
}

document.getElementById('btnBuscar').addEventListener('click', async () => {
    const nomeBusca = document.getElementById('searchNome').value.trim();
    if (!nomeBusca) {
        listar();
        return;
    }
    try {
        const resposta = await fetch(`${URL}/buscarNome?nome=${encodeURIComponent(nomeBusca)}`, {
            method: 'GET',
            headers: obterHeadersAutenticados()
        });
        if (resposta.ok) {
            const resultado = await resposta.json();
            listar(resultado);
        }
    } catch (error) {
        console.error(error);
    }
});

document.getElementById('btnLimparBusca').addEventListener('click', () => {
    document.getElementById('searchNome').value = '';
    listar();
});

function prepararEdicao(paciente) {
    document.getElementById('formTitle').textContent = "Modificar Ficha do Paciente";
    document.getElementById('pacienteId').value = paciente.id;
    document.getElementById('nome').value = paciente.nome;
    document.getElementById('cpf').value = paciente.cpf;
    document.getElementById('telefone').value = paciente.telefone;
    document.getElementById('cep').value = paciente.cep;
    document.getElementById('rua').value = paciente.rua;
    document.getElementById('bairro').value = paciente.bairro;
    document.getElementById('cidade').value = paciente.cidade;
    document.getElementById('estado').value = paciente.estado;
    document.getElementById('numero').value = paciente.numero;
    document.getElementById('nome').focus();
}

function limpar() {
    document.getElementById('formPaciente').reset();
    document.getElementById('pacienteId').value = '';
    document.getElementById('formTitle').textContent = "Cadastrar Novo Paciente";
}

document.getElementById('limpar').addEventListener('click', limpar);

listar();