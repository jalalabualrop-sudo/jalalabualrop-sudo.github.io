document.addEventListener('DOMContentLoaded', function () {
  var items = document.querySelectorAll('.beliefs-bar .belief');
  if (items.length === 0) { return; }
  var current = Math.floor(Math.random() * items.length);
  items[current].classList.add('is-active');
  if (items.length < 2) { return; }
  setInterval(function () {
    var next = current;
    while (next === current) { next = Math.floor(Math.random() * items.length); }
    items[current].classList.remove('is-active');
    current = next;
    items[current].classList.add('is-active');
  }, 5000);
});
