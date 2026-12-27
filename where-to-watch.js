(function () {
  'use strict';
  if (!window.Lampa || window.my_where) return;
  window.my_where = true;

  var groups = { flatrate: 'За підпискою', free: 'Безкоштовно', ads: 'З рекламою', rent: 'Оренда', buy: 'Купівля' };

  function show(movie, type) {
    var ret = Lampa.Controller.enabled().name;
    var close = function () { Lampa.Controller.toggle(ret); };
    var url = Lampa.TMDB.api(type + '/' + movie.id + '/watch/providers?api_key=' + Lampa.TMDB.key());
    $.ajax({ url: url, dataType: 'json', timeout: 15000 })
      .done(function (data) {
        var ua = (data.results || {}).UA || {};
        var items = [];
        Object.keys(groups).forEach(function (g) {
          (ua[g] || []).forEach(function (p) {
            items.push({ title: p.provider_name, subtitle: groups[g] });
          });
        });
        if (!items.length) return Lampa.Noty.show('Легальних джерел в Україні не знайдено');
        Lampa.Select.show({ title: 'Де подивитися (дані JustWatch)', items: items, onSelect: close, onBack: close });
      })
      .fail(function () { Lampa.Noty.show('Не вдалося отримати дані TMDB'); });
  }

  Lampa.Listener.follow('full', function (e) {
    if (e.type !== 'complite') return;
    var movie = e.data.movie;
    if (!movie || !movie.id || (movie.source && movie.source !== 'tmdb' && movie.source !== 'cub')) return;
    var type = movie.name ? 'tv' : 'movie';
    var body = e.object.activity.render();
    var button = $('<div class="full-start__button selector"><span>Де подивитися</span></div>');
    button.on('hover:enter', function () { show(movie, type); });
    body.find('.full-start-new__buttons, .full-start__buttons').eq(0).append(button);
  });
})();
