const b=document.querySelector('[data-copy]');
b.onclick=async()=>{const s=b.querySelector('span');try{await navigator.clipboard.writeText(location.href);s.textContent=b.dataset.done}catch{s.textContent=b.dataset.failed}}
