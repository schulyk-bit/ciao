/*
 * Українське кіно для Lampa — v7.
 * Ініціалізація через повторні перевірки: не покладається на одноразову
 * подію app/ready, яку плагін міг пропустити.
 */
(function () {
    'use strict';

    var componentName = 'ukrainian_cinema_v7';
    var componentAdded = false;
    var attempts = 0;
    var timer = null;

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

    function tryInit() {
        attempts++;

        if (!window.Lampa || !window.Lampa.Component || !window.Lampa.Activity ||
            typeof window.$ !== 'function') return false;

        var menu = $('.menu .menu__list').eq(0);
        if (!menu.length) return false;

        if ($('.ukcinema-v7-menu').length) {
            window.ukrainian_cinema_v7_ready = true;
            return true;
        }

        if (!componentAdded) {
            Lampa.Component.add(componentName, CinemaScreen);
            componentAdded = true;
        }

        var button = $('<li class="menu__item selector ukcinema-v7-menu">' +
            '<div class="menu__ico"><span style="font-size:30px">🇺🇦</span></div>' +
            '<div class="menu__text">Українське кіно</div></li>');

        button.on('hover:enter', openCinema);
        menu.append(button);

        window.ukrainian_cinema_v7_ready = true;
        if (window.Lampa.Noty && typeof window.Lampa.Noty.show === 'function') {
            window.Lampa.Noty.show('🇺🇦 Українське кіно додано в меню');
        }
        return true;
    }

    if (window.ukrainian_cinema_v7_started) return;
    window.ukrainian_cinema_v7_started = true;

    timer = setInterval(function () {
        if (tryInit()) {
            clearInterval(timer);
            timer = null;
        } else if (attempts >= 240) {
            clearInterval(timer);
            timer = null;
            console.log('[Українське кіно v7] Не знайдено меню Lampa після 120 секунд');
            if (window.Lampa && window.Lampa.Noty && typeof window.Lampa.Noty.show === 'function') {
                window.Lampa.Noty.show('Плагін запустився, але не знайшов меню Lampa');
            }
        }
    }, 500);

    tryInit();
})();
