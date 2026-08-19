document.addEventListener('DOMContentLoaded',function(){
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const orderBtns = document.querySelectorAll('#orderBtn, #heroOrder');

  navToggle && navToggle.addEventListener('click',()=>{
    nav.classList.toggle('show');
  });

  orderBtns.forEach(btn=>{
    btn.addEventListener('click',()=>{
      alert('Thanks! This is a demo — integrate your ordering flow.');
    });
  });
});
