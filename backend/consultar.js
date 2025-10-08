// backend/consultar.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Função para consultar todos os produtos
async function consultarProdutos() {
  try {
    const produtos = await prisma.produto.findMany(); // Consulta todos os produtos
    console.log(produtos);
  } catch (error) {
    console.error('Erro ao consultar produtos:', error);
  } finally {
    await prisma.$disconnect();
  }
}

consultarProdutos();// Chama a função para consultar produtos
