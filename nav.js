// Back strip at the top of the page: inside a task -> that section's list; on a list -> main menu.
(function(){
  var css = document.createElement('style');
  css.textContent =
    '#site-back-bar{background:#e4efef;border-bottom:1px solid #cfe0df;padding:6px max(12px,env(safe-area-inset-left,0px));padding-top:max(6px,env(safe-area-inset-top,0px))}' +
    '#site-back{font:600 15px/1 system-ui,-apple-system,"Segoe UI",sans-serif;color:#2f6b70;background:none;border:0;padding:8px 4px;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#site-back:focus-visible{outline:2px solid #2f6b70;outline-offset:2px;border-radius:4px}' +
    '@media (prefers-color-scheme:dark){#site-back-bar{background:#1d3335;border-color:#2c3d3c}#site-back{color:#7cbcc0}}' +
    '@media (max-width:700px){select{font-size:16px!important}}'; // stops iPhone zooming in on the passage picker
  document.head.appendChild(css);

  var bar = document.createElement('div');
  bar.id = 'site-back-bar';
  var btn = document.createElement('button');
  btn.id = 'site-back'; btn.type = 'button';
  bar.appendChild(btn);
  document.body.insertBefore(bar, document.body.firstChild);

  function taskBack(){
    var ib = document.getElementById('idxBtn');
    if (ib && /^#(task|text)-/.test(location.hash)) return function(){ ib.click(); };
    var t = document.getElementById('task'), b = document.getElementById('back');
    if (t && b && !t.classList.contains('hidden')) return function(){ b.click(); };
    return null;
  }
  function update(){ btn.textContent = taskBack() ? '← К списку заданий' : '← Главное меню'; }
  btn.addEventListener('click', function(){
    var f = taskBack();
    if (f) { f(); window.scrollTo(0,0); setTimeout(update, 0); }
    else location.href = 'index.html';
  });
  window.addEventListener('hashchange', function(){ setTimeout(update, 0); });
  document.addEventListener('click', function(){ setTimeout(update, 0); }, true);
  update();
})();
