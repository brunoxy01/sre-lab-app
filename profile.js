let storedProfile={};try{storedProfile=JSON.parse(localStorage.getItem('srelab-profile')||'{}')||{};}catch{}
window.sreProfile={name:typeof storedProfile.name==='string'?storedProfile.name.slice(0,40):'Explorador'};
window.sreProfile.username=window.sreProfile.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,24)||'explorador';
window.saveSreProfile=function(name){try{localStorage.setItem('srelab-profile',JSON.stringify({name:name.trim().slice(0,40)||'Explorador'}));}catch{}};
document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('[data-profile-name]').forEach(el=>el.textContent=window.sreProfile.name);const field=document.querySelector('#profile-name');if(field)field.value=window.sreProfile.name;document.querySelector('#profile-form')?.addEventListener('submit',e=>{e.preventDefault();window.saveSreProfile(field.value);location.reload();});});
