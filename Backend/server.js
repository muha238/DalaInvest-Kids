// Backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Мидлварлар (Middleware)
app.use(cors());
app.use(express.json()); // JSON форматындағы деректерді қабылдау үшін

// Тест маршруты
app.get('/', (req, res) => {
    res.send('DalaInvest Kids Backend жұмыс істеп тұр! 🚀');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Сервер ${PORT}-портта қосылды.`);
});
// Пайдаланушыны тіркеу маршруты
app.post('/register', require('./controllers/authController').register);