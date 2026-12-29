import {db,staffKey,code} from './db.js';
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.open).showModal());
function wire(formId,collection,key,found,missing){
  const form=document.getElementById(formId),out=form.querySelector('output');
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    out.className='';out.textContent='Checking…';
    try{
      const {fs,store}=await db();
      const snap=await fs.getDoc(fs.doc(store,collection,await key(form.elements)));
      const d=snap.data(),ok=snap.exists()&&d.active!==false;
      out.className=ok?'ok':'bad';
      out.textContent=ok?found(d):missing;
    }catch(err){
      console.error(err);
      out.textContent='We could not check right now. Email jointhandscharitty@gmail.com before paying anything.';
    }
  });
}
wire('staffForm','staff',f=>staffKey(f.name.value,f.phone.value,f.staffId.value,f.dept.value),
  d=>`Verified: ${d.name}, ${d.department}, is a registered staff member.`,
  'Not verified. Check the details, do not send money, and report it to jointhandscharitty@gmail.com.');
wire('payForm','payments',f=>code(f.pid.value)||'NONE',
  d=>`Payment found: KSh ${d.amount} for ${d.purpose} on ${d.date}.`,
  'No record found. New payments may not be entered yet. Email jointhandscharitty@gmail.com with your payment ID.');
