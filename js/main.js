const cfg=window.PORTFOLIO_CONFIG||{};
const menu=document.querySelector('.menu'), links=document.querySelector('.navlinks');
if(menu) menu.addEventListener('click',()=>links.classList.toggle('open'));
document.querySelectorAll('[data-phone]').forEach(el=>el.textContent=cfg.phoneDisplay||'Add phone number');
document.querySelectorAll('[data-whatsapp]').forEach(el=>{const msg=encodeURIComponent('Hi Atharv, I visited your portfolio and would like to connect.');el.href=`https://wa.me/${cfg.whatsappNumber}?text=${msg}`;el.target='_blank';el.rel='noopener';});
document.querySelectorAll('[data-email]').forEach(el=>{el.textContent=cfg.email;el.href=`mailto:${cfg.email}`;});
const form=document.querySelector('#contactForm');if(form)form.addEventListener('submit',e=>{e.preventDefault();const name=document.querySelector('#name').value.trim(),email=document.querySelector('#email').value.trim(),message=document.querySelector('#message').value.trim();const text=encodeURIComponent(`Hi Atharv, I'm ${name}.\nMy email: ${email}\n\n${message}`);window.open(`https://wa.me/${cfg.whatsappNumber}?text=${text}`,'_blank','noopener');});
