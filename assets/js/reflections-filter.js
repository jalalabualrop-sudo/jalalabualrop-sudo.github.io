document.addEventListener('DOMContentLoaded', function () {
  var buttons = document.querySelectorAll('.filter-btn');
  var items = document.querySelectorAll('.reflection-item');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      var filter = btn.getAttribute('data-filter');
      items.forEach(function (item) {
        var tags = (item.getAttribute('data-tags') || '').split(' ');
        item.style.display = (filter === 'all' || tags.indexOf(filter) > -1) ? '' : 'none';
      });
    });
  });
});
