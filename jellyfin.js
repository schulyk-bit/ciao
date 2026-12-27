(function () {
  'use strict';
  if (!window.Lampa || window.my_jellyfin) return;
  window.my_jellyfin = true;

  var get = function (k) { return String(Lampa.Storage.get(k, '') || '').trim(); };
  var server = function () { return get('jf_url').replace(/\/+$/, ''); };
  var link = function (path) {
    return server() + path + (path.indexOf('?') < 0 ? '?' : '&') + 'ApiKey=' + encodeURIComponent(get('jf_key'));
  };

  function load(path, done) {
    Lampa.Loading.start(function () { Lampa.Loading.stop(); });
    $.ajax({ url: link(path), dataType: 'json', timeout: 15000 })
      .done(function (data) {
        Lampa.Loading.stop();
        if (data.Items && data.Items.length) done(data.Items);
        else Lampa.Noty.show('Нічого не знайдено');
      })
      .fail(function () {
        Lampa.Loading.stop();
        Lampa.Noty.show('Jellyfin недоступний: перевірте адресу та ключ');
      });
  }

  function menu(title, items, onSelect, back) {
    Lampa.Select.show({ title: title, items: items, onSelect: onSelect, onBack: back });
  }

  function play(item, ret) {
    var video = { title: item.Name, url: link('/Videos/' + item.Id + '/stream?static=true') };
    Lampa.Controller.toggle(ret);
    Lampa.Player.play(video);
    Lampa.Player.playlist([video]);
  }

  function list(type, title, ret, root) {
    load('/Items?Recursive=true&SortBy=SortName&IncludeItemTypes=' + type, function (data) {
      var items = data.map(function (i) {
        return { title: i.Name + (i.ProductionYear ? ' (' + i.ProductionYear + ')' : ''), item: i };
      });
      menu(title, items, function (a) {
        if (type === 'Movie') return play(a.item, ret);
        load('/Shows/' + a.item.Id + '/Episodes', function (eps) {
          menu(a.item.Name, eps.map(function (e) {
            return { title: 'S' + (e.ParentIndexNumber || 0) + ' E' + (e.IndexNumber || 0) + ' · ' + e.Name, item: e };
          }), function (b) { play(b.item, ret); }, function () { list(type, title, ret, root); });
        });
      }, root);
    });
  }

  function open() {
    var ret = Lampa.Controller.enabled().name;
    var close = function () { Lampa.Controller.toggle(ret); };
    if (!server() || !get('jf_key')) {
      return Lampa.Noty.show('Заповніть Налаштування → Моя медіатека');
    }
    var root = function () {
      menu('Моя медіатека', [{ title: 'Фільми', type: 'Movie' }, { title: 'Серіали', type: 'Series' }],
        function (a) { list(a.type, a.title, ret, root); }, close);
    };
    root();
  }

  function start() {
    Lampa.SettingsApi.addComponent({
      component: 'jf', name: 'Моя медіатека',
      icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4l16 8-16 8z"/></svg>'
    });
    [['jf_url', 'Адреса сервера', 'Наприклад http://192.168.1.10:8096'],
     ['jf_key', 'API-ключ', 'Jellyfin: Панель керування → API Keys']].forEach(function (p) {
      Lampa.SettingsApi.addParam({
        component: 'jf',
        param: { name: p[0], type: 'input', values: '', default: '' },
        field: { name: p[1], description: p[2] }
      });
    });
    var button = $('<li class="menu__item selector"><div class="menu__ico"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4l16 8-16 8z"/></svg></div><div class="menu__text">Моя медіатека</div></li>');
    button.on('hover:enter', open);
    $('.menu .menu__list').eq(0).append(button);
  }

  if (window.appready) start();
  else Lampa.Listener.follow('app', function (e) { if (e.type === 'ready') start(); });
})();
