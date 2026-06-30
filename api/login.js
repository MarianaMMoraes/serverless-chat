import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'dev-secret-key';

// Esta função representa um handler serverless simples.
// Ela é intencionalmente pequena para que possa ser implantada
// como uma função isolada em plataformas como Vercel ou AWS Lambda.
export default async function handler(req, res) {
  // Só aceita POST — isso deixa a intenção clara e evita confusão.
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { username } = req.body || {};
  if (!username) {
    // Feedback amigável quando o cliente esquece de enviar o usuário
    return res.status(400).json({ error: 'username is required' });
  }

  // Geramos um token JWT simples (mock) para simular autenticação.
  // Em produção, use uma chave forte e um fluxo de autenticação real.
  const token = jwt.sign({ user: username }, SECRET, { expiresIn: '1h' });

  // Retornamos o token para o cliente usar nas próximas requisições.
  return res.json({ token });
}
