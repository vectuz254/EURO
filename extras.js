(()=>{
const root=document.documentElement,get=k=>{try{return localStorage.getItem(k)}catch{return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const el=(tag,props={},html='')=>{const e=Object.assign(document.createElement(tag),props);e.innerHTML=html;return e};
const dark=d=>{root.classList.toggle('dark',d);theme.textContent=d?'☀️':'🌙';theme.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')};

const bar=el('div',{className:'fabs'});
const theme=el('button',{type:'button',onclick:()=>{const d=!root.classList.contains('dark');dark(d);set('theme',d?'dark':'light')}});
const info=el('button',{type:'button',onclick:()=>box.showModal()},'🛡️ Notices');
const mail=el('a',{href:'https://mail.google.com/mail/?view=cm&fs=1&to=jointhandscharitty@gmail.com&su=Inquiry',target:'_blank',rel:'noopener'},'✉️ Gmail');
bar.append(theme,info,mail);

const box=el('dialog',{className:'notices'},`
<h3>Please read first</h3>
<h4>Fraud notice</h4><p>Membership is free: we take no payment for it. Donate only through our company Paybill <b>329329</b>, account <b>0100423503300</b>. Never send money to a personal number. Verify staff on our home page before dealing with them.</p>
<h4>Cookies and storage</h4><p>We use browser storage to remember your theme and that you read this, and to keep members logged in. Fonts load from Google.</p>
<h4>Privacy</h4><p>We use your details only to run our services and do not sell them. <a href="privacy.html"><u>Read the privacy policy</u></a>.</p>
<form method="dialog"><button class="btn-primary full-width">I have read this</button></form>`);
box.addEventListener('close',()=>set('notices','read'));
document.body.append(bar,box);
dark(get('theme')?get('theme')==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
if(!get('notices')&&!location.pathname.endsWith('privacy.html'))box.showModal();

// Show / hide password
document.querySelectorAll('input[type=password]').forEach(i=>{
  const w=el('span',{className:'pw'}),b=el('button',{type:'button'},'👁️');
  b.setAttribute('aria-label','Show password');
  i.before(w);w.append(i,b);
  b.onclick=()=>{const show=i.type==='password';i.type=show?'text':'password';b.textContent=show?'🙈':'👁️';b.setAttribute('aria-label',show?'Hide password':'Show password')};
});

// Sign-up: strength threshold and acknowledgment
const p=document.getElementById('signupPassword');
if(p){
  p.minLength=8;
  const m=el('meter',{min:0,max:5,low:3,high:4,optimum:5,value:0}),t=el('small');
  p.closest('label').after(m,t,el('label',{className:'ack'},'<input type="checkbox" required> <span>I have read the fraud notice, <a href="privacy.html" target="_blank"><u>privacy policy</u></a> and cookie notice. I understand membership is free.</span>'));
  const check=()=>{
    const v=p.value,miss=[[v.length>=8,'8+ characters'],[/[a-z]/.test(v),'a small letter'],[/[A-Z]/.test(v),'a capital letter'],[/\d/.test(v),'a number'],[/[^A-Za-z0-9]/.test(v),'a symbol']].filter(r=>!r[0]).map(r=>r[1]);
    m.value=5-miss.length;
    t.textContent=miss.length?'Password needs '+miss.join(', '):'Strong password';
    p.setCustomValidity(miss.length?t.textContent:'');
  };
  p.addEventListener('input',check);check();
}
})();
