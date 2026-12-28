/*
 * Українське кіно — плагін для Lampa 3.5.7+
 * Додає окремий пункт меню зі списком українських онлайн-каталогів.
 */
(function () {
    'use strict';

    var PLUGIN = 'ukrainian_cinema';
    var MENU_FLAG = PLUGIN + '_menu_added';
    var READY_FLAG = PLUGIN + '_ready';

    if (window[READY_FLAG]) return;
    window[READY_FLAG] = true;

    var sources = [
        {
            title: 'UAKino',
            description: 'Фільми та серіали українською',
            url: 'https://uakino.best/ua/'
        },
        {
            title: 'UAFix',
            description: 'Каталог українського кіно',
            url: 'https://uafix.net/'
        },
        {
            title: 'UASerials',
            description: 'Українські серіали',
            url: 'https://uaserials.my/'
        }
    ];

    function notify(message) {
        if (window.Lampa && Lampa.Noty && typeof Lampa.Noty.show === 'function') {
            Lampa.Noty.show(message);
        }
    }

    function openSource(source) {
        if (!source || !source.url) return;

        if (Lampa.Platform && typeof Lampa.Platform.openURL === 'function') {
            Lampa.Platform.openURL(source.url);
        } else {
            notify('Відкрийте сайт у браузері: ' + source.url);
        }
    }

    function CinemaScreen() {
        var html = $('<div class="ukcinema-screen"></div>');
        var destroyed = false;

        function render() {
            var content = '';
            content += '<div class="ukcinema-wrap" style="padding:24px;color:#fff;">';
            content += '<div style="font-size:30px;font-weight:700;margin-bottom:8px;">🇺🇦 Українське кіно</div>';
            content += '<div style="font-size:18px;opacity:.75;margin-bottom:22px;">Обирай українське кіно!</div>';

            sources.forEach(function (source, index) {
                content += '<div class="selector ukcinema-source" data-index="' + index + '" ' +
                    'style="padding:18px 20px;margin:12px 0;background:#252525;border-radius:12px;">';
                content += '<div style="font-size:22px;font-weight:700;">' + source.title + '</div>';
                content += '<div style="font-size:16px;opacity:.7;margin-top:5px;">' + source.description + '</div>';
                content += '</div>';
            });

            content += '</div>';
            html.html(content);

            html.find('.ukcinema-source').off('hover:enter').on('hover:enter', function () {
                if (destroyed) return;
                var index = Number($(this).attr('data-index'));
                openSource(sources[index]);
            });
        }

        this.create = function () {
            destroyed = false;
            render();
            return this.render();
        };

        this.render = function () {
            return html;
        };

        this.start = function () {
            destroyed = false;
        };

        this.pause = function () {};
        this.stop = function () {};

        this.destroy = function () {
            destroyed = true;
            html.find('.ukcinema-source').off('hover:enter');
            html.remove();
        };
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
        if (window[MENU_FLAG]) return;

        // Основний спосіб — штатне меню Lampa.
        if (Lampa.Menu && typeof Lampa.Menu.addButton === 'function') {
            var icon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h16v3H4zm0 6h16v3H4zm0 6h10v3H4z"/></svg>';
            Lampa.Menu.addButton(icon, 'Українське кіно', openPlugin);
            window[MENU_FLAG] = true;
            return;
        }

        // Резервний спосіб для збірок без Menu.addButton.
        var menu = $('.menu .menu__list').eq(0);
        if (!menu.length) return;
        if (menu.find('.ukcinema-menu-item').length) {
            window[MENU_FLAG] = true;
            return;
        }

        var button = $('<li class="menu__item selector ukcinema-menu-item"><div class="menu__text">🇺🇦 Українське кіно</div></li>');
        button.on('hover:enter', openPlugin);
        menu.append(button);
        window[MENU_FLAG] = true;
    }

    function init() {
        if (!window.Lampa || !Lampa.Component || !Lampa.Activity) return;

        if (!Lampa.Component.get || !Lampa.Component.get(PLUGIN)) {
            Lampa.Component.add(PLUGIN, CinemaScreen);
        }

        addMenu();
        notify('Плагін «Українське кіно» активовано');
    }

    if (window.appready) {
        init();
    } else if (window.Lampa && Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
        Lampa.Listener.follow('app', function (event) {
            if (event.type === 'ready') init();
        });
    } else {
        // Якщо скрипт завантажився раніше за Lampa, повторно чекаємо подію готовності.
        var attempts = 0;
        var wait = setInterval(function () {
            attempts++;
            if (window.Lampa && Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
                clearInterval(wait);
                if (window.appready) init();
                else Lampa.Listener.follow('app', function (event) {
                    if (event.type === 'ready') init();
                });
            } else if (attempts > 40) {
                clearInterval(wait);
            }
        }, 250);
    }
})();
