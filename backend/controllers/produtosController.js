// backend/controllers/produtosController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function listarProdutos(req, res) {
    const produtos = await prisma.produto.findMany();
    res.json(produtos);
}

async function cadastrarProduto(req, res) {
    const { nome, tipo, preco, quantidade } = req.body;
    const novoProduto = await prisma.produto.create({
        data: { nome, tipo, preco: parseFloat(preco), quantidade: parseInt(quantidade) }
    });
    res.json(novoProduto);
}

async function excluirProduto(req, res) {
    const { id } = req.params;
    await prisma.produto.delete({ where: { id: parseInt(id) } });
    res.sendStatus(204);
}

module.exports = {
    listarProdutos,
    cadastrarProduto,
    excluirProduto
};
