const express = require('express');
const path = require('path');
const app = express();

//avisando para o express que os arquivos (html, css e js) estão na pasta public. 
app.use(express.static(path.join(__dirname, '../public')));

app.listen(3000, () => {
    console.log("Servidor rodando em https://localhost:3000");
})