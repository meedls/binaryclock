const express = require('express');
const bodyParser = require('body-parser');
const addon = require('./build/Release/addon.node');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Маршрут: текущее время + бинарные часы
app.get('/binary-now', (req, res) => {
    const current = addon.getTime(); // "HH:MM:SS"

    const [h, m, s] = current.split(':').map(Number);

    const hBin = h.toString(2).padStart(6, '0').split('').map(Number);
    const mBin = m.toString(2).padStart(6, '0').split('').map(Number);
    const sBin = s.toString(2).padStart(6, '0').split('').map(Number);

    res.json({
        time: current,
        binary: {
            h: hBin,
            m: mBin,
            s: sBin
        }
    });
});

app.get('/now', (req, res) => {
    const current = addon.getTime(); // "HH:MM:SS"
    res.json({ time: current });
});

// Старт сервера
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});
