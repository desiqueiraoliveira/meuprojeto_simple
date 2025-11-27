async function fetchCourses(){
  const res = await fetch(API + '/courses');
  const courses = await res.json();
  const el = document.getElementById('courses');
  el.innerHTML = '';
  courses.forEach(c => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${c.thumb}" alt="${c.title}" />
      <h3>${c.title}</h3>
      <p>${c.short}</p>
      <button data-id="${c.id}">Ver Curso</button>
    `;
    el.appendChild(card);
  });
  document.querySelectorAll('.card button').forEach(b => b.addEventListener('click', openCourse));
}

async function openCourse(e){
  const id = e.target.dataset.id;
  const res = await fetch(API + '/course/' + id);
  if(!res.ok){ alert('Curso não encontrado'); return; }
  const course = await res.json();
  document.getElementById('modal-title').innerText = course.title;
  const list = document.getElementById('lessons-list');
  list.innerHTML = '';
  course.lessons.forEach(l => {
    const d = document.createElement('div');
    d.className = 'lesson';
    d.innerText = l.title;
    d.dataset.video = l.video;
    d.addEventListener('click', () => {
      document.getElementById('video-src').src = l.video;
      const v = document.getElementById('video-player');
      v.load();
      v.scrollIntoView({behavior:'smooth'});
    });
    list.appendChild(d);
  });
  document.getElementById('course-modal').classList.remove('hidden');
}

// auth
function showAuth(){ document.getElementById('auth-modal').classList.remove('hidden'); }
function hideAuth(){ document.getElementById('auth-modal').classList.add('hidden'); }
function showArea(){ document.getElementById('area-modal').classList.remove('hidden'); renderArea(); }
function hideArea(){ document.getElementById('area-modal').classList.add('hidden'); }

// login/register handlers
document.addEventListener('DOMContentLoaded', ()=>{
  fetchCourses();
  document.getElementById('btn-login').addEventListener('click', showAuth);
  document.getElementById('close-auth').addEventListener('click', hideAuth);
  document.getElementById('close-modal').addEventListener('click', ()=> document.getElementById('course-modal').classList.add('hidden'));
  document.getElementById('btn-area').addEventListener('click', showArea);
  document.getElementById('close-area').addEventListener('click', hideArea);

  document.getElementById('do-login').addEventListener('click', async ()=>{
    const u = document.getElementById('login-username').value;
    const p = document.getElementById('login-password').value;
    const res = await fetch(API + '/auth/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({username:u,password:p})});
    const data = await res.json();
    if(data.success){
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', data.username);
      document.getElementById('login-msg').innerText = 'Entrou com sucesso!';
      setTimeout(()=>{ hideAuth(); },800);
    } else {
      document.getElementById('login-msg').innerText = data.message || 'erro';
    }
  });

  document.getElementById('do-register').addEventListener('click', async ()=>{
    const u = document.getElementById('reg-username').value;
    const p = document.getElementById('reg-password').value;
    const res = await fetch(API + '/auth/register',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({username:u,password:p})});
    const data = await res.json();
    if(data.success){
      document.getElementById('reg-msg').innerText = 'Registrado! Faça login.';
      // switch to login
      document.getElementById('register-form').classList.add('hidden');
      document.getElementById('login-form').classList.remove('hidden');
    } else {
      document.getElementById('reg-msg').innerText = data.message || 'erro';
    }
  });

  document.getElementById('show-register').addEventListener('click', (ev)=>{ ev.preventDefault(); document.getElementById('login-form').classList.add('hidden'); document.getElementById('register-form').classList.remove('hidden');});
  document.getElementById('show-login').addEventListener('click', (ev)=>{ ev.preventDefault(); document.getElementById('register-form').classList.add('hidden'); document.getElementById('login-form').classList.remove('hidden');});
});

function renderArea(){
  const username = localStorage.getItem('username');
  const area = document.getElementById('area-content');
  area.innerHTML = '';
  if(!username){
    area.innerHTML = '<p>Você não está logado. Faça login para ver sua área.</p>';
    return;
  }
  area.innerHTML = `<p>Olá <strong>${username}</strong> — bem-vindo à sua área.</p><p>Seus cursos (exemplo):</p>`;
  // For simplicity, show all courses as "inscritos" in this demo
  fetch(API + '/courses').then(r=>r.json()).then(courses=>{
    const ul = document.createElement('div');
    courses.forEach(c=>{
      const item = document.createElement('div');
      item.className = 'card';
      item.innerHTML = `<h4>${c.title}</h4><p>${c.short}</p><button onclick="openCourseFromArea('${c.id}')">Abrir</button>`;
      ul.appendChild(item);
    });
    area.appendChild(ul);
  });
}

function openCourseFromArea(id){
  // reuse fetch logic
  fetch(API + '/course/' + id).then(r=>r.json()).then(course=>{
    document.getElementById('modal-title').innerText = course.title;
    const list = document.getElementById('lessons-list');
    list.innerHTML = '';
    course.lessons.forEach(l => {
      const d = document.createElement('div');
      d.className = 'lesson';
      d.innerText = l.title;
      d.dataset.video = l.video;
      d.addEventListener('click', () => {
        document.getElementById('video-src').src = l.video;
        const v = document.getElementById('video-player');
        v.load();
        v.scrollIntoView({behavior:'smooth'});
      });
      list.appendChild(d);
    });
    document.getElementById('area-modal').classList.add('hidden');
    document.getElementById('course-modal').classList.remove('hidden');
  });
}
