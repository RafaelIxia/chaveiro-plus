const prisma = require('../prisma'); // Importa a instância do Prisma Client
const express = require('express');
const router = express.Router();
const {
    listarProdutos,
    cadastrarProduto,
    excluirProduto
} = require('../controllers/produtosController');

router.get('/produtos', listarProdutos);
router.post('/produtos', cadastrarProduto);
router.delete('/produtos/:id', excluirProduto);

module.exports = router;

router.get('/produtos/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const produto = await prisma.produto.findUnique({
            where: { id: parseInt(id) }
        });

        if (!produto) {
            return res.status(404).json({ erro: 'Produto não encontrado' });
        }

        res.json(produto);
    } catch (erro) {
        console.error('Erro ao buscar produto:', erro);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});
router.put('/produtos/:id', async (req, res) => {
    const { id } = req.params;
    const { nome, tipo, preco, quantidade } = req.body;

    try {
        const produtoAtualizado = await prisma.produto.update({
            where: { id: parseInt(id) },
            data: { nome, tipo, preco, quantidade }
        });

        res.json(produtoAtualizado);
    } catch (erro) {
        console.error('Erro ao atualizar produto:', erro);
        res.status(500).json({ erro: 'Erro ao atualizar produto' });
    }
});