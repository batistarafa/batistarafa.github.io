document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(document.activeElement===a)a.blur()}));
