# Backend (Flask)
Instruções rápidas:
```bash
cd backend
python3 -m pip install -r requirements.txt
python3 app.py
```
Endpoints úteis:
- GET /api/courses  -> lista cursos
- GET /api/course/<id> -> detalhes do curso
- POST /api/auth/register {username,password}
- POST /api/auth/login {username,password}
