const api = (p, opts={}) => fetch('/api' + p, opts).then(r => r.json().catch(()=>({})));

async function loadProjects(){
  const list = await api('/projects');
  const el = document.getElementById('projects');
  if (!list || list.length === 0) el.innerHTML = '<div class="small">No projects yet.</div>';
  else el.innerHTML = list.map(p => `<div><strong>${p.name}</strong> — <span class="small">${p.owner_name}</span> <button onclick="openProject(${p.id})" class="btn">Open</button></div>`).join('');
}

async function openProject(id){
  const data = await api('/projects/' + id);
  if (!data) return;
  const board = document.getElementById('board-area');
  const cols = { todo:[], inprogress:[], done:[] };
  data.tasks.forEach(t => cols[t.status] = cols[t.status] || [], cols[t.status].push(t));
  board.innerHTML = `
    <h2>${data.project.name}</h2>
    <div class="board">
      ${['todo','inprogress','done'].map(s => `
        <div class="column">
          <h3>${s.toUpperCase()}</h3>
          <div id="${s}-col">${(cols[s]||[]).map(t=>`<div class="card"><strong>${t.title}</strong><div class="small">${t.assignee_name||'Unassigned'}</div><div class="small">${t.description||''}</div><div style="margin-top:8px"><button class="btn" onclick="openTask(${t.id})">Open</button></div></div>`).join('')}</div>
          <div style="margin-top:8px;">
            <input class="input" id="${s}-title" placeholder="New task title"/>
            <button class="btn" onclick="createTask(${id}, '${s}')">Add</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  // join socket room
  if (window.socket) window.socket.emit('joinProject', id);
}

async function createTask(projectId, status){
  const title = document.getElementById(status + '-title').value.trim();
  if (!title) return alert('Title required');
  await fetch('/api/tasks', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ projectId, title, status }) });
  openProject(projectId);
}

async function openTask(id){
  const res = await fetch('/api/tasks/' + id);
  const data = await res.json().catch(()=>null);
  if (!data || data.error) {
    // fallback: fetch via projects endpoint - not implemented here
    return alert('Open task via project view');
  }
}

// Download handler (server serves the zip)
document.getElementById('download-zip').onclick = () => { /* default link */ };

loadProjects();
