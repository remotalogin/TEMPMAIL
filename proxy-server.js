import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';

const app = express();
const PORT = 3001;

// Configuração da API TempMail
const API_KEY = "Bearer tempmail.20250814.mhnfmriw94lkwb5d2o46y46u9kv3bsp5cd09dt2mz0d0g8v6";
const BASE_URL = "https://api.tempmail.lol";

// Middleware
app.use(cors());
app.use(express.json());

// Endpoint para criar caixa de entrada
app.post('/api/inbox/create', async (req, res) => {
  try {
    const response = await fetch(`${BASE_URL}/v2/inbox/create`, {
      method: 'POST',
      headers: {
        'Authorization': API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    
    if (response.ok) {
      res.json(data);
    } else {
      res.status(response.status).json(data);
    }
  } catch (error) {
    console.error('Erro ao criar caixa de entrada:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Endpoint para buscar emails
app.get('/api/inbox', async (req, res) => {
  try {
    const { token } = req.query;
    
    if (!token) {
      return res.status(400).json({ error: 'Token é obrigatório' });
    }

    const response = await fetch(`${BASE_URL}/v2/inbox?token=${token}`, {
      method: 'GET',
      headers: {
        'Authorization': API_KEY,
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();
    
    if (response.ok) {
      res.json(data);
    } else {
      res.status(response.status).json(data);
    }
  } catch (error) {
    console.error('Erro ao buscar emails:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor proxy rodando na porta ${PORT}`);
});
