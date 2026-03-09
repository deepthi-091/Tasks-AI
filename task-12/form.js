const form=document.getElementById('signup-form');
const summary=document.getElementById('summary');

form.addEventListener('submit',e=>{
  e.preventDefault();
  let firstError=null;
  let messages=[];
  const name=form.name.value.trim();
  const email=form.email.value.trim();
  const pass=form.password.value;
  const confirm=form.confirm.value;
  const terms=form.terms.checked;
  
  form.querySelectorAll('.error').forEach(span=>span.textContent='');
  
  if(name===''){form.name.nextElementSibling.textContent='Name required'; firstError=firstError||form.name;}
  if(email==='' || !/\S+@\S+\.\S+/.test(email)){form.email.nextElementSibling.textContent='Valid email required'; firstError=firstError||form.email;}
  if(pass.length<6){form.password.nextElementSibling.textContent='Password min 6 chars'; firstError=firstError||form.password;}
  if(confirm!==pass){form.confirm.nextElementSibling.textContent='Passwords must match'; firstError=firstError||form.confirm;}
  if(!terms){form.terms.parentElement.nextElementSibling.textContent='Accept terms'; firstError=firstError||form.terms;}
  
  if(firstError){firstError.scrollIntoView({behavior:'smooth',block:'center'}); summary.textContent='Please fix errors above';}
  else{summary.textContent='Form submitted successfully!'; summary.style.color='green'; form.reset();}
});