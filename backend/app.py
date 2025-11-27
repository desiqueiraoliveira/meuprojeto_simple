from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os, json, uuid

app = Flask(__name__)
CORS(app)

DATA_DIR = os.path.dirname(__file__)
USERS_FILE = os.path.join(DATA_DIR, "users.json")
COURSES_FILE = os.path.join(DATA_DIR, "courses.json")

# ensure files exist
if not os.path.exists(USERS_FILE):
    with open(USERS_FILE, "w") as f:
        json.dump([], f)
if not os.path.exists(COURSES_FILE):
    # small sample courses
    sample = [
        {
            "id": "c1",
            "title": "Introdução ao Python",
            "short": "Aprenda o básico de Python com exemplos simples.",
            "thumb": "https://picsum.photos/seed/c1/400/250",
            "lessons": [
                {"id":"c1-l1","title":"Instalando Python","video":"https://www.w3schools.com/html/mov_bbb.mp4"},
                {"id":"c1-l2","title":"Variáveis e Tipos","video":"https://www.w3schools.com/html/mov_bbb.mp4"}
            ]
        },
        {
            "id": "c2",
            "title": "HTML e CSS Básico",
            "short": "Crie páginas estáticas modernas e responsivas.",
            "thumb": "https://picsum.photos/seed/c2/400/250",
            "lessons": [
                {"id":"c2-l1","title":"Estrutura HTML","video":"https://www.w3schools.com/html/mov_bbb.mp4"},
                {"id":"c2-l2","title":"Estilizando com CSS","video":"https://www.w3schools.com/html/mov_bbb.mp4"}
            ]
        },
        {
            "id": "c3",
            "title": "JavaScript para iniciantes",
            "short": "Interatividade no navegador com JS puro.",
            "thumb": "https://picsum.photos/seed/c3/400/250",
            "lessons": [
                {"id":"c3-l1","title":"Console e DOM","video":"https://www.w3schools.com/html/mov_bbb.mp4"},
                {"id":"c3-l2","title":"Eventos e Funções","video":"https://www.w3schools.com/html/mov_bbb.mp4"}
            ]
        },
        {
            "id": "c4",
            "title": "React (visão geral)",
            "short": "Entenda os fundamentos do React (componentes e props).",
            "thumb": "https://picsum.photos/seed/c4/400/250",
            "lessons": [
                {"id":"c4-l1","title":"Componentes","video":"https://www.w3schools.com/html/mov_bbb.mp4"},
                {"id":"c4-l2","title":"Props e State","video":"https://www.w3schools.com/html/mov_bbb.mp4"}
            ]
        },
        {
            "id": "c5",
            "title": "Git e GitHub",
            "short": "Controle de versão básico para colaborar em projetos.",
            "thumb": "https://picsum.photos/seed/c5/400/250",
            "lessons": [
                {"id":"c5-l1","title":"git init e commit","video":"https://www.w3schools.com/html/mov_bbb.mp4"},
                {"id":"c5-l2","title":"GitHub básico","video":"https://www.w3schools.com/html/mov_bbb.mp4"}
            ]
        }
    ]
    with open(COURSES_FILE, "w") as f:
        json.dump(sample, f, indent=2)

def load_users():
    with open(USERS_FILE, "r") as f:
        return json.load(f)

def save_users(u):
    with open(USERS_FILE, "w") as f:
        json.dump(u, f, indent=2)

@app.route('/api/courses', methods=['GET'])
def get_courses():
    with open(COURSES_FILE, "r") as f:
        courses = json.load(f)
    return jsonify(courses)

@app.route('/api/course/<course_id>', methods=['GET'])
def get_course(course_id):
    with open(COURSES_FILE, "r") as f:
        courses = json.load(f)
    for c in courses:
        if c['id'] == course_id:
            return jsonify(c)
    return jsonify({'error':'not found'}), 404

@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    username = data.get('username','').strip()
    password = data.get('password','')
    if not username or not password:
        return jsonify({'success':False,'message':'username and password required'}), 400
    users = load_users()
    if any(u['username']==username for u in users):
        return jsonify({'success':False,'message':'username exists'}), 409
    user = {'id': str(uuid.uuid4()), 'username': username, 'password': password}
    users.append(user)
    save_users(users)
    return jsonify({'success':True, 'message':'registered','username':username})

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    username = data.get('username','').strip()
    password = data.get('password','')
    users = load_users()
    for u in users:
        if u['username']==username and u['password']==password:
            # simple token (in-memory not persisted)
            token = str(uuid.uuid4())
            # in real app store sessions; here we return basic token for frontend localStorage
            return jsonify({'success':True,'username':username,'token':token})
    return jsonify({'success':False,'message':'invalid credentials'}), 401

if __name__ == '__main__':
    print('Starting backend on http://127.0.0.1:5000')
    app.run(debug=True, host='127.0.0.1', port=5000)
