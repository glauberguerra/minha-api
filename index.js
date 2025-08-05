const express = require('express');
const app = express();

// Rota principal (quando acessar o site)
app.get('/', (req, res) => {
  res.send('Olá, mundo! API simples no ar 🌍');
});

// Rodar o servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
