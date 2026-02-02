const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Base de datos en memoria (se reinicia si el servidor se reinicia)
let votesData = {};

// Rutas API
app.get('/api/votes', (req, res) => {
    res.json({ votes: votesData });
});

app.post('/api/vote', (req, res) => {
    const { name, votes } = req.body;
    
    if (!name || !votes) {
        return res.status(400).json({ error: 'Nombre y votos requeridos' });
    }
    
    votesData[name] = votes;
    res.json({ success: true, votes: votesData });
});

app.get('/api/reset', (req, res) => {
    votesData = {};
    res.json({ success: true, message: 'Votos reiniciados' });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Servidor de votación ejecutándose en puerto ${PORT}`);
});
