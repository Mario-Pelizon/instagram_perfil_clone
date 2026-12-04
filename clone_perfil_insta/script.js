(function () {
 'use strict';
 var tabs = Array.from(document.querySelectorAll('[role=tab]'));
 var panels = Array.from(document.querySelectorAll('[role=tabpanel]'));
 var input = document.querySelector('input[name=busca]');
 var notice = document.getElementById('search-status');
 var normalize = function(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
 function filter() {
  var panel = panels.find(function(p) { return !p.hidden; });
  var query = normalize(input.value.trim()); var visible = 0;
  panel.querySelectorAll('.publicacao-single').forEach(function(post) { post.hidden = !normalize(post.dataset.caption || '').includes(query); if (!post.hidden) visible++; });
  notice.textContent = query ? (visible ? visible + ' exemplos encontrados nesta aba.' : 'Nenhum exemplo encontrado nesta aba.') : '';
 }
 function activate(tab, focus) {
  tabs.forEach(function(t) { var selected=t===tab; t.setAttribute('aria-selected', String(selected));t.tabIndex=selected?0:-1; });
  panels.forEach(function(panel) { panel.hidden=panel.id!==tab.dataset.aba; });
  filter(); if (focus) tab.focus();
 }
 tabs.forEach(function(tab,i) {
  tab.addEventListener('click', function() { activate(tab, false); });
  tab.addEventListener('keydown', function(e) {
   var next = e.key==='ArrowRight'?(i+1)%tabs.length:e.key==='ArrowLeft'?(i+tabs.length-1)%tabs.length:e.key==='Home'?0:e.key==='End'?tabs.length-1:null;
   if(next!==null){e.preventDefault();activate(tabs[next],true);}
  });
 });
 input.addEventListener('input',filter);activate(tabs[0],false);
 document.querySelectorAll('.publicacao-single img').forEach(function(img,index) { img.addEventListener('error',function() { img.hidden=true;img.parentElement.classList.add('gato-exemplo');img.parentElement.style.backgroundPosition=['0% 0%','100% 0%','0% 100%','100% 100%'][index%4];img.parentElement.setAttribute('role','img');img.parentElement.setAttribute('aria-label',img.alt+' — alternativa local'); }); });
})();
