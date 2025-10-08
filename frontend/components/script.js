// frontend/script.js/script.js

// Função para listar todos os produtos na tabela
async function listarProdutos() {
    try {
        const resposta = await fetch('http://localhost:3000/produtos');
        const produtos = await resposta.json();

        const tabela = document.querySelector('#tabela-produtos tbody');
        tabela.innerHTML = '';

        produtos.forEach(produto => {
            const linha = document.createElement('tr');

            linha.innerHTML = `
                <td>${produto.id}</td>
                <td>${produto.nome}</td>
                <td>${produto.tipo}</td>
                <td>R$ ${produto.preco.toFixed(2)}</td>
                <td>${produto.quantidade}</td>
                <td>
                    <button onclick="carregarProduto(${produto.id})">Editar</button>
                    <button onclick="excluirProduto(${produto.id})">Excluir</button>
                </td>
            `;

            tabela.appendChild(linha);
        });
    } catch (erro) {
        console.error('Erro ao listar produtos:', erro);
    }
}

// Função para carregar um produto no formulário para edição
async function carregarProduto(id) {
    try {
        const resposta = await fetch(`http://localhost:3000/produtos/${id}`);
        const produto = await resposta.json();

        console.log('Produto carregado:', produto);

        if (!produto || !produto.nome) {
            mostrarMensagem('⚠️ Produto não encontrado ou inválido.', 'erro');
            return;
        }

        document.getElementById('nome').value = produto.nome ?? '';
        document.getElementById('tipo').value = produto.tipo ?? '';
        document.getElementById('preco').value = produto.preco ?? '';
        document.getElementById('quantidade').value = produto.quantidade ?? '';

        document.getElementById('form-produto').dataset.id = produto.id;
    } catch (erro) {
        console.error('Erro ao carregar produto:', erro);
        mostrarMensagem('❌ Erro ao carregar produto para edição.', 'erro');
    }
}

// Função para excluir um produto
async function excluirProduto(id) {
    try {
        const resposta = await fetch(`http://localhost:3000/produtos/${id}`, {
            method: 'DELETE'
        });

        if (resposta.ok) {
            alert('Produto excluído com sucesso!');
            listarProdutos();
        } else {
            alert('Erro ao excluir produto.');
        }
    } catch (erro) {
        console.error('Erro ao excluir produto:', erro);
    }
}

// Inicialização após carregamento da página
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-produto');
    const mensagem = document.getElementById('mensagem');

    form.dataset.id = ''; // Garante que o formulário começa em modo de cadastro

    listarProdutos(); // Carrega os produtos na tabela

    // Envio do formulário
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nome = document.getElementById('nome').value;
        const tipo = document.getElementById('tipo').value;
        const preco = parseFloat(document.getElementById('preco').value);
        const quantidade = parseInt(document.getElementById('quantidade').value);

        const id = form.dataset.id;
        const produto = { nome, tipo, preco, quantidade };

        try {
            if (id) {
                // Atualizar produto existente
                const resposta = await fetch(`http://localhost:3000/produtos/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(produto)
                });

                if (resposta.ok) {
                    mostrarMensagem('✅ Produto atualizado com sucesso!', 'sucesso');
                    form.reset();
                    delete form.dataset.id;
                    listarProdutos();
                } else {
                    mostrarMensagem('⚠️ Erro ao atualizar o produto.', 'erro');
                }
            } else {
                // Cadastrar novo produto
                const resposta = await fetch('http://localhost:3000/produtos', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(produto)
                });

                if (resposta.ok) {
                    mostrarMensagem('✅ Produto cadastrado com sucesso!', 'sucesso');
                    form.reset();
                    listarProdutos();
                } else {
                    mostrarMensagem('⚠️ Erro ao cadastrar o produto.', 'erro');
                }
            }
        } catch (erro) {
            console.error('Erro na requisição:', erro);
            mostrarMensagem('❌ Falha na conexão com o servidor.', 'erro');
        }
    });

    // Função para exibir mensagens visuais

});

function mostrarMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.style.padding = '10px';
    mensagem.style.marginBottom = '10px';
    mensagem.style.borderRadius = '5px';
    mensagem.style.color = '#fff';

    if (tipo === 'sucesso') {
        mensagem.style.backgroundColor = '#4CAF50';
    } else {
        mensagem.style.backgroundColor = '#f44336';
    }

    setTimeout(() => {
        mensagem.textContent = '';
        mensagem.style.backgroundColor = '';
    }, 4000);
}
