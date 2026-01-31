// Very small client-side auth demo using localStorage
// NOTE: This is for learning/demo only — not for production use.

const $ = id => document.getElementById(id);

// Elements
const signinForm = $('signin-form');
const signupForm = $('signup-form');
const dashboard = $('dashboard');
const userNameEl = $('user-name');
const userEmailEl = $('user-email');
const logoutBtn = $('logout-btn');
const signinMsg = $('signin-msg');
const signupMsg = $('signup-msg');

// Navigation buttons
$('show-signin').addEventListener('click', () => toggleForms('signin'))
$('show-signup').addEventListener('click', () => toggleForms('signup'))

function toggleForms(mode){
  if(mode === 'signin'){
    signinForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
    $('show-signin').classList.add('active');
    $('show-signup').classList.remove('active');
  } else {
    signinForm.classList.add('hidden');
    signupForm.classList.remove('hidden');
    $('show-signin').classList.remove('active');
    $('show-signup').classList.add('active');
  }
}

// Utilities: storage
function readUsers(){
  const raw = localStorage.getItem('cuiB_users') || '[]';
  try { return JSON.parse(raw); } catch(e){ return [] }
}
function writeUsers(users){
  localStorage.setItem('cuiB_users', JSON.stringify(users));
}
function setCurrentUser(email){ localStorage.setItem('cuiB_current', email) }
function getCurrentUserEmail(){ return localStorage.getItem('cuiB_current') }
function clearCurrentUser(){ localStorage.removeItem('cuiB_current') }

// Hash password with SubtleCrypto (SHA-256) for basic protection in client demo
async function hashPassword(password){
  const enc = new TextEncoder();
  const buf = await crypto.subtle.digest('SHA-256', enc.encode(password));
  return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
}

// Registration
signupForm.addEventListener('submit', async (e)=>{
  e.preventDefault();
  signupMsg.textContent = '';
  const name = $('signup-name').value.trim();
  const email = $('signup-email').value.trim().toLowerCase();
  const password = $('signup-password').value;
  if(!name || !email || !password){ signupMsg.textContent = 'Please fill all fields.'; return }
  const users = readUsers();
  if(users.some(u=>u.email === email)){ signupMsg.textContent = 'An account with that email already exists.'; return }
  const hashed = await hashPassword(password);
  users.push({name, email, passwordHash: hashed, created: Date.now()});
  writeUsers(users);
  setCurrentUser(email);
  // redirect to Home page after successful signup
  window.location.href = 'home.html';
});

// Sign in
signinForm.addEventListener('submit', async (e)=>{
  e.preventDefault();
  signinMsg.textContent = '';
  const email = $('signin-email').value.trim().toLowerCase();
  const password = $('signin-password').value;
  if(!email || !password){ signinMsg.textContent = 'Please fill all fields.'; return }
  const users = readUsers();
  const user = users.find(u=>u.email === email);
  if(!user){ signinMsg.textContent = 'No account found for that email.'; return }
  const hashed = await hashPassword(password);
  if(hashed !== user.passwordHash){ signinMsg.textContent = 'Incorrect password.'; return }
  setCurrentUser(email);
  // redirect to Home page after successful signin
  window.location.href = 'home.html';
});

logoutBtn.addEventListener('click', ()=>{ clearCurrentUser(); // send back to index
  window.location.href = 'index.html'; })

// UI
function renderDashboard(){
  const email = getCurrentUserEmail();
  const users = readUsers();
  const user = users.find(u=>u.email === email);
  if(user){
    userNameEl.textContent = user.name;
    userEmailEl.textContent = user.email;
    dashboard.classList.remove('hidden');
    $('auth-area').classList.add('hidden');
    $('signin-msg').textContent = '';
    $('signup-msg').textContent = '';
  } else {
    renderAuth();
  }
}

function renderAuth(){
  dashboard.classList.add('hidden');
  $('auth-area').classList.remove('hidden');
}

// On load
window.addEventListener('DOMContentLoaded', ()=>{
  if(getCurrentUserEmail()) renderDashboard();
  else renderAuth();
});

// For demo convenience: expose small helper on window
window._auth_demo = { readUsers, clearCurrentUser, writeUsers };
