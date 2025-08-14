const express = require('express');
const app = express();
const PORT = 3000;

console.log("Iniciando servidor...");

app.get('/', (req, res) => {
    console.log("ENTROU AQUI");
    res.send("HELLO WORLD!");
});

app.listen(PORT, () => {
    console.log(`App online na porta ${PORT}`);
});