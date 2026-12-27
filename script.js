const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

// Quick exit: replaces this page so the back button does not return here
$$('.quick-exit').forEach(b=>b.addEventListener('click',()=>location.replace('https://www.google.com')));

const menu=$('.menu'),nav=$('#nav');
const setNav=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.textContent=o?'Close':'Menu'};
menu.addEventListener('click',()=>setNav(!nav.classList.contains('open')));
$$('#nav a').forEach(a=>a.addEventListener('click',()=>setNav(false)));

// Choosing a role fills in the form
const interest=$('#f-int');
const mark=()=>$$('[data-interest]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.interest===interest.value));
$$('[data-interest]').forEach(b=>b.addEventListener('click',()=>{interest.value=b.dataset.interest;mark();reset();$('#connect').scrollIntoView();$('#f-name').focus({preventScroll:true})}));
interest.addEventListener('change',mark);mark();

const form=$('#interest-form'),ok=$('#form-success'),err=$('#form-error'),btn=form.querySelector('[type=submit]');
function reset(){ok.hidden=true;form.hidden=false}
$('#send-another').addEventListener('click',()=>{reset();interest.focus()});
form.addEventListener('submit',async e=>{
  e.preventDefault();err.hidden=true;btn.disabled=true;btn.textContent='Sending';
  try{
    const r=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'},body:new URLSearchParams(new FormData(form)).toString()});
    if(!r.ok)throw new Error(r.status);
    const v=n=>(form.elements[n]?.value||'').trim(),first=v('name').split(/\s+/)[0];
    ok.querySelector('[data-first]').textContent=first?', '+first+',':'';ok.querySelector('[data-email]').textContent=v('email')?' at '+v('email'):'';
    $('#sent-for').textContent={'Board or advisory service':'You offered to serve on the board or advisory circle.','Community partnership':'You asked about a community partnership.','Volunteering':'You offered to volunteer.','Future giving':'You asked about future giving. We are not accepting tax-deductible donations yet.','General updates':'You asked to follow our progress.'}[v('interest')]||'';
    form.reset();mark();form.hidden=true;ok.hidden=false;ok.focus({preventScroll:true});ok.scrollIntoView();
  }catch(_){err.hidden=false}
  if(window.turnstile)try{turnstile.reset()}catch(_){}
  btn.disabled=false;btn.textContent='Join the interest list';
});
