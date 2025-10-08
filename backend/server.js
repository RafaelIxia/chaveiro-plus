const { PrismaClient } = require('@prisma/client'); // Importa o PrismaClient do pacote @prisma/client
const prisma = new PrismaClient(); // Cria uma instância do PrismaClient para interagir com o banco de dados

// 1. Importa o módulo Express para usar no projeto
const express = require('express');
const cors = require('cors');// Importa o middleware CORS para permitir requisições de diferentes origens
const produtosRoutes = require('./routes/produtosRoutes'); // Importa as rotas de produtos

// 2. Cria uma instância da aplicação Express
const app = express();
app.use(cors()); // Habilita CORS para permitir requisições de diferentes origens
app.use(express.json()); // Middleware para interpretar JSON no corpo das requisições
app.use(produtosRoutes); // Usa as rotas de produtos


// 3. Define a porta onde o servidor vai rodar
const PORT = 3000;

// 4. Cria uma rota GET para o endereço principal "/"
app.get('/', (req, res) => {
    res.send('Chaveiro Plus API funcionando!');
});

// Rota para cadastrar um novo produto
app.post('/produtos', async (req, res) => {
    const { nome, tipo, preco, quantidade } = req.body;

    try {
        const novoProduto = await prisma.Produto.create({
            data: {
                nome,
                tipo,
                preco,
                quantidade
            }
        });

        res.status(201).json(novoProduto);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao cadastrar produto' });
    }
});

// Rota para listar todos os produtos
app.get('/produtos', async (req, res) => {
    try {
        const produtos = await prisma.produto.findMany();
        res.json(produtos);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar produtos' });
    }
});

// Rota para excluir um produto pelo ID
app.delete('/produtos/:id', async (req, res) => {
    const { id } = req.params;

    try {
        await prisma.produto.delete({
            where: { id: Number(id) }
        });

        res.json({ mensagem: 'Produto excluído com sucesso' });
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao excluir produto' });
    }
});


// Rota para atualizar um produto existente
app.put('/produtos/:id', async (req, res) => {
    const { id } = req.params;
    const { nome, tipo, preco, quantidade } = req.body;

    try {
        const produtoAtualizado = await prisma.produto.update({
            where: { id: Number(id) },
            data: { nome, tipo, preco, quantidade }
        });

        res.json(produtoAtualizado);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao atualizar produto' });
    }
});




// 5. Inicia o servidor e escuta na porta definida
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
