# Serverless Demo — Funções independentes em JavaScript

Descrição
- Projeto demonstrativo de um backend serverless simples usando funções independentes.

Estrutura do projeto
- api/
  - login.js  — função que emite um token JWT mockado (POST)
  - message.js — função que valida token e recebe mensagem (POST)
  - health.js — health check (GET/ANY)
- server.js — adaptador local para simular plataforma serverless (apenas para teste local)
- package.json

O que é arquitetura serverless
- Em serverless, o backend é composto por funções independentes (handlers) que são executadas por demanda.
- Cada função é isolada e pode ser escalada independentemente pela plataforma (Vercel, AWS Lambda, etc.).

Como cada função funciona de forma independente
- Cada arquivo em `api/` exporta `default` uma função `handler(req, res)`.
- Elas não dependem de um servidor global; um adaptador local (`server.js`) apenas direciona requisições para fins de desenvolvimento.

Escalabilidade
- Cada função pode escalar de forma independente conforme a demanda, permitindo maior flexibilidade e eficiência no uso de recursos.

JWT
- O endpoint `/api/login` gera um token JWT simples usando `jsonwebtoken`.
- O endpoint `/api/message` espera um header `Authorization: Bearer <token>` e valida o token antes de processar a mensagem.

Rodando localmente (simulação)
1. Instale dependências:

```bash
npm install
```

2. Inicie o adaptador local:

```bash
npm start
# ou
NODE_ENV=development JWT_SECRET=uma_chave_segura npm start
```

3. Endpoints disponíveis:
- POST http://localhost:3000/api/login
- POST http://localhost:3000/api/message
- ANY  http://localhost:3000/api/health

Exemplos de requisição

1) Obter token (login):

```bash
curl -s -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"alice"}'

# resposta: {"token":"..."}
```

2) Enviar mensagem (usar token retornado):

```bash
curl -s -X POST http://localhost:3000/api/message \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN_AQUI>" \
  -d '{"message":"Olá mundo"}'

# resposta: {"status":"sent","messageId":"msg_...","by":"alice"}
```

3) Health check:

```bash
curl http://localhost:3000/api/health
# resposta: {"status":"ok","uptime":...,"timestamp":...}
```

Qualidade do código
- Código simples, modular e com comentários básicos.
- Cada função não conhece a infra de roteamento — pode ser implantada separadamente.

Próximos passos (opcional)
- Implantar cada arquivo `api/*.js` em uma plataforma serverless (Vercel, Netlify, AWS Lambda).
- Substituir o secret do JWT por variáveis de ambiente seguras.

"Cada função pode escalar de forma independente conforme a demanda, permitindo maior flexibilidade e eficiência no uso de recursos."