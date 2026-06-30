// Função de verificação de saúde (health check).
// Retorna informações básicas sobre o estado da função/instância.
export default function handler(req, res) {
  return res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: Date.now()
  });
}
