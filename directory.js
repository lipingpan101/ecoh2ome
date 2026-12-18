function filterPeople(q){let n=0;document.querySelectorAll('#people details').forEach(d=>{let k=0;d.querySelectorAll('.entry').forEach(e=>{e.hidden=!e.textContent.toLowerCase().includes(q.trim().toLowerCase());if(!e.hidden)k++}
);d.hidden=!k;d.open=true;n+=k}
);document.getElementById('count').textContent=q?n+' matching entries':''}


