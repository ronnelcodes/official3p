// Footer copyright year updates itself every January 1
document.querySelectorAll('[data-year]').forEach(el=>{el.textContent=new Date().getFullYear();});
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
    form.reset();mark();form.hidden=true;ok.hidden=false;ok.focus();
  }catch(_){err.hidden=false}
  if(window.turnstile)try{turnstile.reset()}catch(_){}
  btn.disabled=false;btn.textContent='Join the interest list';
});
