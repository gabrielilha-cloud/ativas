const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.get('/api/dados', (req, res) => {
  try {
    const dados2 = JSON.parse(fs.readFileSync('dados2.json', 'utf8'));
    const dados3 = JSON.parse(fs.readFileSync('dados3.json', 'utf8'));

    res.json({ dados2, dados3 });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao ler os arquivos JSON' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
