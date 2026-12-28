/*
 * Українське кіно для Lampa.
 * Використовує пряме додавання елемента в DOM головного меню,
 * як у штатних плагінах Lampa (наприклад IPTV).
 */
(function () {
    'use strict';

    if (window.ukrainian_cinema_v6_ready) return;
    window.ukrainian_cinema_v6_ready = true;

    var componentName = 'ukrainian_cinema_v6';
    var sources = [
        { title: 'UAKino', description: 'Фільми та серіали українською', url: 'https://uakino.best/ua/' },
        { title: 'UAFix', description: 'Каталог українського кіно', url: 'https://uafix.net/' },
        { title: 'UASerials', description: 'Українські серіали', url: 'https://uaserials.my/' }
    ];

    function CinemaScreen() {
        var html = $('<div class="ukcinema-screen"></div>');
        this.create = function () {
            var body = $('<div style="padding:24px;color:#fff"><div style="font-size:28px;margin-bottom:20px">🇺🇦 Українське кіно</div></div>');
            sources.forEach(function (source) {
                var item = $('<div class="selector" style="padding:18px;margin:10px 0;background:#252525;border-radius:10px"><div class="uk-title" style="font-size:22px"></div><div class="uk-desc" style="opacity:.7"></div></div>');
                item.find('.uk-title').text(source.title);
                item.find('.uk-desc').text(source.description);
                item.on('hover:enter', function () {
                    if (Lampa.Platform && typeof Lampa.Platform.openURL === 'function') Lampa.Platform.openURL(source.url);
                    else window.open(source.url, '_blank');
                });
                body.append(item);
            });
            html.empty().append(body);
            return this.render();
        };
        this.render = function () { return html; };
        this.start = function () {};
        this.stop = function () {};
        this.pause = function () {};
        this.destroy = function () { html.remove(); };
    }

    function openCinema() {
        Lampa.Activity.push({
            url: '',
            title: 'Українське кіно',
            component: componentName,
            page: 1
        });
    }

    function addMenuItem() {
        if ($('.ukcinema-v6-menu').length) return;

        Lampa.Component.add(componentName, CinemaScreen);

        var button = $('<li class="menu__item selector ukcinema-v6-menu">' +
            '<div class="menu__ico"><svg width="38" height="36" viewBox="0 0 38 36" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '<path d="M19 2L35 11V25L19 34L3 25V11L19 2Z" stroke="currentColor" stroke-width="3" fill="none"/>' +
            '<path d="M3 11L19 20L35 11M19 20V34" stroke="currentColor" stroke-width="3"/>' +
            '</svg></div><div class="menu__text">Українське кіно</div></li>');

        button.on('hover:enter', openCinema);

        // Це той самий спосіб, який використовує штатний плагін IPTV.
        $('.menu .menu__list').eq(0).append(button);

        console.log('[Українське кіно] Пункт додано до головного меню');
        if (Lampa.Noty && Lampa.Noty.show) {
            Lampa.Noty.show('🇺🇦 Українське кіно додано в меню');
        }
    }

    function init() {
        if (!window.Lampa || !$) return;
        addMenuItem();
    }

    if (window.appready) {
        init();
    } else if (window.Lampa && Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
        Lampa.Listener.follow('app', function (event) {
            if (event.type === 'ready') init();
        });
    } else {
        var tries = 0;
        var timer = setInterval(function () {
            tries++;
            if (window.Lampa && window.appready) {
                clearInterval(timer);
                init();
            } else if (tries >= 80) {
                clearInterval(timer);
                console.log('[Українське кіно] Не вдалося дочекатися запуску Lampa');
            }
        }, 250);
    }
})();
