/*
 * Українське кіно для Lampa 3.5.7+
 * Стабільна ініціалізація за стандартним шаблоном Lampa.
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
        Lampa.Activity.push({
            url: '',
            title: 'Українське кіно',
            component: PLUGIN,
            page: 1
        });
    }

    function init() {
        if (!window.Lampa) {
            log('Помилка: об’єкт Lampa ще не доступний');
            return;
        }

        try {
            Lampa.Component.add(PLUGIN, CinemaScreen);
            log('Компонент зареєстровано');
        } catch (error) {
            log('Помилка реєстрації компонента', error);
        }

        var icon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 22 8v8l-10 6L2 16V8zm0 2.3L5 8.5l7 4.2 7-4.2zM4 10.2v4.7l7 4.2v-4.7zm16 0-7 4.2v4.7l7-4.2z"/></svg>';

        try {
            if (Lampa.Menu && typeof Lampa.Menu.addButton === 'function') {
                Lampa.Menu.addButton(icon, 'Українське кіно', openPlugin);
                log('Кнопку додано через Lampa.Menu.addButton');
                if (Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show('🇺🇦 Українське кіно додано в меню');
                return;
            }

            var menu = window.jQuery ? $('.menu .menu__list').eq(0) : null;
            if (menu && menu.length) {
                var button = $('<li class="menu__item selector ukcinema-menu-item"><div class="menu__ico">' + icon + '</div><div class="menu__text">Українське кіно</div></li>');
                button.on('hover:enter', openPlugin);
                menu.append(button);
                log('Кнопку додано через DOM меню');
                if (Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show('🇺🇦 Українське кіно додано в меню');
            } else {
                log('Не знайдено API меню або DOM-контейнер меню');
                if (Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show('Українське кіно: не знайдено меню Lampa');
            }
        } catch (error) {
            log('Помилка додавання кнопки', error);
            if (Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show('Помилка плагіна Українське кіно');
        }
    }

    // Важливо: перевіряємо саме window.Lampa, щоб не впасти,
    // якщо скрипт завантажився раніше за основний застосунок.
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
                log('Тайм-аут: Lampa не стала доступною для плагіна');
            }
        }, 250);
    }
})();
