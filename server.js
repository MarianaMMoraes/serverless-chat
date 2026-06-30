import express from 'express';
import login from './api/login.js';
import message from './api/message.js';
import health from './api/health.js';

const app = express();
app.use(express.json());

// Este arquivo é apenas um adaptador para facilitar testes locais.
// Em uma plataforma serverless real, cada handler abaixo seria
// invocado separadamente pela infraestrutura (sem um servidor Express global).
app.post('/api/login', (req, res) => login(req, res));
app.post('/api/message', (req, res) => message(req, res));
app.all('/api/health', (req, res) => health(req, res));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serverless simulation running on http://localhost:${PORT}`);
});
