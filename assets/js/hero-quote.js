document.addEventListener('DOMContentLoaded', function () {
  var box = document.getElementById('hero-quote');
  var text = document.getElementById('hero-text');
  var button = document.getElementById('hero-next');
  var pool = document.querySelectorAll('#hero-pool p');
  if (!box || !text || pool.length === 0) { return; }
  var phrases = [];
  pool.forEach(function (p) { phrases.push(p.textContent); });
  var current = 0;
  function show(index) {
    current = index;
    text.textContent = phrases[index];
    if (phrases[index].length > 220) { text.classList.add('is-long'); } else { text.classList.remove('is-long'); }
    box.classList.add('ready');
    text.classList.remove('fade');
    void text.offsetWidth;
    text.classList.add('fade');
  }
  show(Math.floor(Math.random() * phrases.length));
  if (button && phrases.length > 1) {
    button.addEventListener('click', function () {
      var next = current;
      while (next === current) { next = Math.floor(Math.random() * phrases.length); }
      show(next);
    });
  }
});
