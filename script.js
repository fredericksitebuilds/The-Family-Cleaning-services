document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('.menu-btn');
  var sidebar = document.querySelector('.sidebar');
  if (!btn || !sidebar) return;
  btn.addEventListener('click', function () {
    sidebar.classList.toggle('open');
    btn.textContent = sidebar.classList.contains('open') ? 'Close' : 'Menu';
  });
});
