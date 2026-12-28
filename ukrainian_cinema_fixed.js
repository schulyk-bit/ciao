/*
 * Українське кіно для Lampa 3.5.7+
 * Пункт бокового меню додається за офіційним прикладом Lampa через DOM.
 */
(function () {
    'use strict';

    if (window.plugin_ukrainian_cinema_started) return;
    window.plugin_ukrainian_cinema_started = true;

    var PLUGIN = 'ukrainian_cinema';
    var sources = [
        { title: 'UAKino', description: 'Фільми та серіали українською', url: 'https://uakino.best/ua/' },
        { title: 'UAFix', description: 'Каталог українського кіно', url: 'https://uafix.net/' },
        { title: 'UASerials', description: 'Українські серіали', url: 'https://uaserials.my/' }
    ];

    function log(message, error) {
        if (window.console && console.log) console.log('[Ukrainian Cinema] ' + message, error || '');
    }

    function openSource(source) {
        if (!source) return;
        if (Lampa.Platform && typeof Lampa.Platform.openURL === 'function') {
            Lampa.Platform.openURL(source.url);
        } else if (window.open) {
            window.open(source.url, '_blank');
        }
    }

    function CinemaScreen() {
        var html = $('<div class="ukcinema-screen"></div>');
        this.create = function () {
            var body = $('<div style="padding:24px;color:#fff"><div style="font-size:28px;margin-bottom:20px">🇺🇦 Українське кіно</div></div>');
            sources.forEach(function (source) {
                var item = $('<div class="selector" style="padding:18px;margin:10px 0;background:#252525;border-radius:10px"><div class="uk-title" style="font-size:22px"></div><div class="uk-desc" style="opacity:.7"></div></div>');
                item.find('.uk-title').text(source.title);
                item.find('.uk-desc').text(source.description);
                item.on('hover:enter', function () { openSource(source); });
                body.append(item);
            });
            html.empty().append(body);
            return this.render();
        };
        this.render = function () { return html; };
        this.start = function () {};
        this.pause = function () {};
        this.stop = function () {};
        this.destroy = function () { html.remove(); };
    }

    function openPlugin() {
        Lampa.Activity.push({ url: '', title: 'Українське кіно', component: PLUGIN, page: 1 });
    }

    function addMenuItem(attempt) {
        attempt = attempt || 0;

        // Не створюємо дубль, якщо пункт уже є.
        if ($('.ukcinema-menu-item').length) return;

        // Документація Lampa: головне меню — перший .menu__list.
        var menu = $('.menu .menu__list').eq(0);
        if (menu.length) {
            var icon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 22 8v8l-10 6L2 16V8zm0 2.3L5 8.5l7 4.2 7-4.2zM4 10.2v4.7l7 4.2v-4.7zm16 0-7 4.2v4.7l7-4.2z"/></svg>';
            var button = $('<li class="menu__item selector ukcinema-menu-item"><div class="menu__ico">' + icon + '</div><div class="menu__text">Українське кіно</div></li>');
            button.on('hover:enter', openPlugin);
            menu.append(button);
            log('Пункт «Українське кіно» вставлено в головне меню');
            if (Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show('🇺🇦 Українське кіно додано в меню');
            return;
        }

        if (attempt < 40) {
            setTimeout(function () { addMenuItem(attempt + 1); }, 500);
        } else {
            log('Не знайдено .menu .menu__list навіть після очікування');
            if (Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show('Українське кіно: не вдалося знайти головне меню');
        }
    }

    function init() {
        if (!window.Lampa) return;

        try {
            Lampa.Component.add(PLUGIN, CinemaScreen);
            log('Компонент зареєстровано');
        } catch (error) {
            log('Помилка реєстрації компонента', error);
        }

        addMenuItem(0);
    }

    function waitForApp() {
        if (window.Lampa && window.appready) {
            init();
        } else if (window.Lampa && Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
            Lampa.Listener.follow('app', function (event) {
                if (event.type === 'ready') init();
            });
        } else {
            var count = 0;
            var timer = setInterval(function () {
                count++;
                if (window.Lampa && window.appready) {
                    clearInterval(timer);
                    init();
                } else if (window.Lampa && Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
                    clearInterval(timer);
                    Lampa.Listener.follow('app', function (event) {
                        if (event.type === 'ready') init();
                    });
                } else if (count >= 80) {
                    clearInterval(timer);
                    log('Тайм-аут очікування Lampa');
                }
            }, 250);
        }
    }

    waitForApp();
})();
