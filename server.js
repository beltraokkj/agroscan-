require('dotenv').config();

const express = require('express');
const path = require('path');

const app = express();

// libera arquivos da pasta public
app.use(express.static(path.join(__dirname, 'public')));
const cors = require('cors');

app.use(cors());

app.use(express.json({
    limit: '15mb'
}));

// FRONT-END
app.use(express.static('public'));
// libera arquivos da pasta public
app.use(express.static(path.join(__dirname, 'public')));

// rota personalizada
app.get('/agroscan', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// ============================
// ROTA DE ANÁLISE
// ============================

app.post('/analisar', async (req, res) => {

    try {

        const response = await fetch('https://api.plant.id/v2/identify', {

            method: 'POST',

            headers: {
                'Api-Key': process.env.PLANT_ID_KEY,
                'Content-Type': 'application/json'
            },

            body: JSON.stringify(req.body)

        });

        const data = await response.json();

        res.status(response.status).json(data);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            erro: 'Erro interno no servidor'
        });

    }

});


// ============================
// INICIAR SERVIDOR

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em:
http://localhost:${PORT}/agroscan`);
});