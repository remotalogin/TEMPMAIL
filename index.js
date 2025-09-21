export default async function handler(req, res) {
  // Configuração da API TempMail
  const API_KEY = "Bearer tempmail.20250814.mhnfmriw94lkwb5d2o46y46u9kv3bsp5cd09dt2mz0d0g8v6";
  const BASE_URL = "https://api.tempmail.lol";

  // Permitir CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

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
      res.status(200).json(data);
    } else {
      res.status(response.status).json(data);
    }
  } catch (error) {
    console.error('Erro ao buscar emails:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
}
