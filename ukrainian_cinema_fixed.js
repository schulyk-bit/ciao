/*
 * Ukrainian Cinema for Lampa 3.5.7+
 * Menu registration follows the Lampa plugin API.
 */
(function () {
    'use strict';

    var PLUGIN = 'ukrainian_cinema';
    if (window.plugin_ukrainian_cinema_loaded) return;
    window.plugin_ukrainian_cinema_loaded = true;

    var sources = [
        { title: 'UAKino', description: 'Фільми та серіали українською', url: 'https://uakino.best/ua/' },
        { title: 'UAFix', description: 'Каталог українського кіно', url: 'https://uafix.net/' },
        { title: 'UASerials', description: 'Українські серіали', url: 'https://uaserials.my/' }
    ];

    function openSource(source) {
        if (!source) return;
        if (Lampa.Platform && typeof Lampa.Platform.openURL === 'function') {
            Lampa.Platform.openURL(source.url);
        } else if (window.open) {
            window.open(source.url, '_blank');
        } else if (Lampa.Noty) {
            Lampa.Noty.show(source.url);
        }
    }

    function CinemaScreen() {
        var html = $('<div class="ukcinema-screen"></div>');
        this.create = function () {
            var body = $('<div style="padding:24px;color:#fff"><div style="font-size:28px;margin-bottom:20px">🇺🇦 Українське кіно</div></div>');
            sources.forEach(function (source) {
                var item = $('<div class="selector" style="padding:18px;margin:10px 0;background:#252525;border-radius:10px"><div style="font-size:22px"></div><div style="opacity:.7"></div></div>');
                item.find('div').eq(0).text(source.title);
                item.find('div').eq(1).text(source.description);
                item.on('hover:enter click', function () { openSource(source); });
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

    function addMenu() {
        var icon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 22 8v8l-10 6L2 16V8zm0 2.3L5 8.5l7 4.2 7-4.2zM4 10.2v4.7l7 4.2v-4.7zm16 0-7 4.2v4.7l7-4.2z"/></svg>';

        // Official Lampa API first.
        if (Lampa.Menu && typeof Lampa.Menu.addButton === 'function') {
            if (!window.plugin_ukrainian_cinema_button) {
                var button = Lampa.Menu.addButton(icon, 'Українське кіно', openPlugin);
                window.plugin_ukrainian_cinema_button = button || true;
            }
            return true;
        }

        // DOM fallback used by Lampa plugin examples.
        var menu = $('.menu .menu__list').eq(0);
        if (!menu.length) return false;
        if (!menu.find('.ukcinema-menu-item').length) {
            var item = $('<li class="menu__item selector ukcinema-menu-item"><div class="menu__ico">' + icon + '</div><div class="menu__text">Українське кіно</div></li>');
            item.on('hover:enter click', openPlugin);
            menu.append(item);
        }
        return true;
    }

    function init() {
        if (!window.Lampa || !Lampa.Component || !Lampa.Activity) return;

        try {
            Lampa.Component.add(PLUGIN, CinemaScreen);
        } catch (error) {
            if (window.console) console.error('[Ukrainian Cinema] component registration:', error);
        }

        var tries = 0;
        var timer = setInterval(function () {
            tries++;
            try {
                if (addMenu()) {
                    clearInterval(timer);
                    if (Lampa.Noty) Lampa.Noty.show('Українське кіно: пункт меню додано');
                    if (window.console) console.log('[Ukrainian Cinema] menu registered');
                } else if (tries >= 60) {
                    clearInterval(timer);
                    if (Lampa.Noty) Lampa.Noty.show('Українське кіно: меню не знайдено. Перевірте консоль.');
                    if (window.console) console.error('[Ukrainian Cinema] menu container not found');
                }
            } catch (error) {
                if (window.console) console.error('[Ukrainian Cinema] menu registration:', error);
                if (tries >= 60) clearInterval(timer);
            }
        }, 500);
    }

    if (window.appready) init();
    else if (Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
        Lampa.Listener.follow('app', function (event) {
            if (event.type === 'ready') init();
        });
    } else {
        var waitCount = 0;
        var waitTimer = setInterval(function () {
            waitCount++;
            if (window.Lampa && Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
                clearInterval(waitTimer);
                if (window.appready) init();
                else Lampa.Listener.follow('app', function (event) {
                    if (event.type === 'ready') init();
                });
            }
            if (waitCount >= 60) clearInterval(waitTimer);
        }, 250);
    }
})();
