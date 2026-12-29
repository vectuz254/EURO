// Shared by the public checks and admin.html
const V='https://www.gstatic.com/firebasejs/10.13.0/';
export async function db(){
  const [{initializeApp,getApps},fs,{firebaseConfig}]=await Promise.all([
    import(V+'firebase-app.js'),import(V+'firebase-firestore.js'),import('../config/firebase-config.js')]);
  const app=getApps()[0]||initializeApp(firebaseConfig);
  return {app,fs,store:fs.getFirestore(app)};
}
const clean=s=>s.trim().toLowerCase().replace(/\s+/g,' ');
export const code=s=>s.toUpperCase().replace(/[^A-Z0-9-]/g,'');
// Record key is a fingerprint of all four details, so every one must match
export async function staffKey(name,phone,id,dept){
  const t=[clean(name),phone.replace(/\D/g,'').slice(-9),code(id),clean(dept)].join('|');
  const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));
  return [...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
