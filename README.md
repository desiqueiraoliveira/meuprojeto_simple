# Projeto: Sistema de Cadastro de Cursos (Simples)
Este é um projeto simples — feito como exercício — que contém um **backend em Flask** e um **frontend estático** (HTML/CSS/JS).
O objetivo é ter um mostruário com 5 cursos, área do aluno simples, e autenticação básica (registro/login).

## Estrutura
- backend/ — API Flask (porta 5000)
  - app.py
  - users.json
  - courses.json
  - requirements.txt
- frontend/ — arquivos estáticos (serve com `python3 -m http.server 3000`)
  - index.html
  - css/
  - js/

## Executando no Ubuntu (passo a passo)
1. Abra um terminal.
2. Instale Python 3 e pip se necessário:
   ```bash
   sudo apt update
   sudo apt install python3 python3-pip -y
   ```
3. Inicie o backend:
   ```bash
   cd meuprojeto_simple/backend
   python3 -m pip install -r requirements.txt
   python3 app.py
   ```
   O backend ficará disponível em `http://127.0.0.1:5000`.
4. Em outro terminal, sirva os arquivos do frontend (para evitar problemas de CORS/arquivos locais):
   ```bash
   cd meuprojeto_simple/frontend
   python3 -m http.server 3000
   ```
   Abra `http://127.0.0.1:3000` no navegador.
5. Use o botão `Entrar / Registrar` para criar uma conta e entrar. A área do aluno é simples e lista os cursos do mostruário.

## Observações (importante para estudo)
- Senhas são armazenadas em texto plano neste exemplo (NÃO usar em produção). É apenas um exercício simples.
- Tokens também são simples (gerados no momento do login) e não há sessão persistida no servidor neste exemplo.
- As aulas usam vídeos públicos de exemplo (mov_bbb.mp4). Em um projeto real você usaria um serviço de hospedagem de mídia.
- Para gravar um vídeo de demonstração você pode usar o Gravador de Tela do Ubuntu ou ferramentas como `obs-studio`.

## Como zip foi gerado
O pacote que você recebeu contém todos os arquivos necessários. Extraia e siga os passos acima.
