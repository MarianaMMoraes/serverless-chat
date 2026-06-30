import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'dev-secret-key';

// Handler leve e independente que valida um token e aceita mensagens.
// Projetado para ser simples e demonstrar como uma função serverless
// pode operar sem depender de um servidor global.
export default async function handler(req, res) {
  // Este endpoint aceita apenas POST — envio de mensagens.
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Esperamos o header 'Authorization: Bearer <token>' — avisamos de forma clara
  const auth = req.headers.authorization || '';
  const match = auth.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return res.status(401).json({ error: 'Missing or invalid Authorization header' });
  }

  const token = match[1];

  try {
    // Tentamos verificar o token; se falhar, retornamos 401.
    const payload = jwt.verify(token, SECRET);

    const { message } = req.body || {};
    if (!message) {
      // Mensagem de erro clara para o cliente corrigir a requisição
      return res.status(400).json({ error: 'message is required' });
    }

    // Simulamos o processamento da mensagem — aqui apenas geramos um id.
    const messageId = `msg_${Date.now()}`;

    // Respondemos com um status amigável e quem enviou a mensagem.
    return res.json({ status: 'sent', messageId, by: payload.user });
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}
