function setImg(btn, url){
  var m = document.getElementById('mainimg');
  if(m){ m.src = url; }
  var bs = btn.parentNode.querySelectorAll('button');
  for(var i=0;i<bs.length;i++){ bs[i].classList.remove('on'); }
  btn.classList.add('on');
}
(function(){
  var grid = document.getElementById('grid');
  if(!grid) return;
  var items = Array.prototype.slice.call(grid.querySelectorAll('.js-item'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-cat]'));
  var q = document.getElementById('q');
  var countEl = document.getElementById('count');
  var emptyEl = document.getElementById('empty');
  var activeCat = 'all';

  function apply(){
    var term = (q && q.value || '').trim().toLowerCase();
    var shown = 0;
    items.forEach(function(it){
      var okCat = activeCat === 'all' || (' ' + it.dataset.cats + ' ').indexOf(' ' + activeCat + ' ') > -1;
      var txt = (it.dataset.name + ' ' + (it.dataset.sku||'')).toLowerCase();
      var okQ = !term || txt.indexOf(term) > -1;
      var show = okCat && okQ;
      it.style.display = show ? '' : 'none';
      if(show) shown++;
    });
    if(countEl) countEl.textContent = shown + ' منتج';
    if(emptyEl) emptyEl.style.display = shown ? 'none' : 'block';
  }
  chips.forEach(function(c){
    c.addEventListener('click', function(){
      chips.forEach(function(x){ x.classList.remove('active'); });
      c.classList.add('active');
      activeCat = c.dataset.cat;
      apply();
    });
  });
  if(q) q.addEventListener('input', apply);
  apply();
})();
