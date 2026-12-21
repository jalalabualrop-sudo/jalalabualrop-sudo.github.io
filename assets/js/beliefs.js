document.addEventListener('DOMContentLoaded', function () {
  var items = document.querySelectorAll('.beliefs-bar .belief');
  if (items.length < 2) { return; }
  var current = 0;
  setInterval(function () {
    items[current].classList.remove('is-active');
    current = (current + 1) % items.length;
    items[current].classList.add('is-active');
  }, 5000);
});
