document.addEventListener('DOMContentLoaded',()=>{
  const tgl=document.getElementById('themeToggle');
  const year=document.getElementById('year');
  const learn=document.getElementById('learnMore');
  year.textContent=new Date().getFullYear();

  tgl.addEventListener('click',()=>{
    document.documentElement.classList.toggle('dark');
    tgl.textContent = document.documentElement.classList.contains('dark') ? '☀️' : '🌙';
  });

  learn.addEventListener('click',()=>{document.getElementById('about').scrollIntoView({behavior:'smooth'});});

  document.querySelectorAll('.interest').forEach(el=>{
    el.addEventListener('click',()=>{
      const name=el.dataset.name||'item';
      el.animate([{transform:'scale(1)'},{transform:'scale(1.03)'},{transform:'scale(1)'}],{duration:240});
      alert(`You clicked ${name}!`);
    });
  });
});
