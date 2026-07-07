const db = require('../config/db');
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    try {
        await db.query("INSERT INTO users (username, password) VALUES ($1, $2)", [username, hashedPassword]);
        res.status(201).send({ message: "Тіркелу сәтті өтті! ✨" });
    } catch (err) {
        res.status(500).send({ error: "Қате орын алды!" });
    }
};
