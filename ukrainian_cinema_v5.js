/*
 * Ukrainian Cinema — Lampa 3.5.7+
 * Fresh URL build to avoid cached older plugin versions.
 */
(function () {
    'use strict';
    if (window.ukrainian_cinema_v5_loaded) return;
    window.ukrainian_cinema_v5_loaded = true;

    var componentName = 'ukrainian_cinema_v5';
    var sources = [
        { title: 'UAKino', description: 'Фільми та серіали українською', url: 'https://uakino.best/ua/' },
        { title: 'UAFix', description: 'Каталог українського кіно', url: 'https://uafix.net/' },
        { title: 'UASerials', description: 'Українські серіали', url: 'https://uaserials.my/' }
    ];

    function Screen() {
        var html = $('<div class="ukcinema-v5-screen"></div>');
        this.create = function () {
            var body = $('<div style="padding:24px;color:#fff"><div style="font-size:28px;margin-bottom:20px">🇺🇦 Українське кіно</div></div>');
            sources.forEach(function (source) {
                var item = $('<div class="selector" style="padding:18px;margin:10px 0;background:#252525;border-radius:10px"><div class="uk-title" style="font-size:22px"></div><div class="uk-desc" style="opacity:.7"></div></div>');
                item.find('.uk-title').text(source.title);
                item.find('.uk-desc').text(source.description);
                item.on('hover:enter', function () {
                    if (Lampa.Platform && Lampa.Platform.openURL) Lampa.Platform.openURL(source.url);
                    else window.open(source.url, '_blank');
                });
                body.append(item);
            });
            html.empty().append(body);
            return html;
        };
        this.render = function () { return html; };
        this.start = function () {};
        this.stop = function () {};
        this.pause = function () {};
        this.destroy = function () { html.remove(); };
    }

    function openScreen() {
        Lampa.Activity.push({ url: '', title: 'Українське кіно', component: componentName, page: 1 });
    }

    function addMenu() {
        Lampa.Component.add(componentName, Screen);

        var icon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 22 8v8l-10 6L2 16V8zm0 2.3L5 8.5l7 4.2 7-4.2zM4 10.2v4.7l7 4.2v-4.7zm16 0-7 4.2v4.7l7-4.2z"/></svg>';

        // Preferred supported Lampa API.
        if (Lampa.Menu && typeof Lampa.Menu.addButton === 'function') {
            try {
                Lampa.Menu.addButton(icon, 'Українське кіно', openScreen);
                console.log('[Ukrainian Cinema v5] Added through Lampa.Menu.addButton');
                return;
            } catch (e) {
                console.log('[Ukrainian Cinema v5] addButton failed; trying DOM', e);
            }
        }

        // Documented DOM fallback for the main sidebar list.
        var list = $('.menu .menu__list').eq(0);
        if (list.length && !$('.ukcinema-v5-menu').length) {
            var button = $('<li class="menu__item selector ukcinema-v5-menu"><div class="menu__ico">' + icon + '</div><div class="menu__text">Українське кіно</div></li>');
            button.on('hover:enter', openScreen);
            list.append(button);
            console.log('[Ukrainian Cinema v5] Added through sidebar DOM');
        } else {
            console.log('[Ukrainian Cinema v5] Main menu list not found');
        }
    }

    function start() {
        if (window.appready) {
            addMenu();
        } else {
            Lampa.Listener.follow('app', function (event) {
                if (event.type === 'ready') addMenu();
            });
        }
    }

    if (window.Lampa && window.Lampa.Listener) start();
    else {
        var tries = 0;
        var wait = setInterval(function () {
            tries++;
            if (window.Lampa && window.Lampa.Listener) {
                clearInterval(wait);
                start();
            } else if (tries > 80) {
                clearInterval(wait);
                console.log('[Ukrainian Cinema v5] Lampa API not found');
            }
        }, 250);
    }
})();
