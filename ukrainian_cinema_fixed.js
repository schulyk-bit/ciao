/*
 * Українське кіно — плагін для Lampa 3.5.7+
 * Версія з надійним додаванням пункту в бокове меню.
 */
(function () {
    'use strict';

    var PLUGIN = 'ukrainian_cinema';
    var READY_FLAG = PLUGIN + '_ready';
    var MENU_FLAG = PLUGIN + '_menu_added';

    if (window[READY_FLAG]) return;
    window[READY_FLAG] = true;

    var sources = [
        { title: 'UAKino', description: 'Фільми та серіали українською', url: 'https://uakino.best/ua/' },
        { title: 'UAFix', description: 'Каталог українського кіно', url: 'https://uafix.net/' },
        { title: 'UASerials', description: 'Українські серіали', url: 'https://uaserials.my/' }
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
            var content = '<div style="padding:24px;color:white;">' +
                '<div style="font-size:30px;font-weight:700;margin-bottom:8px;">🇺🇦 Українське кіно</div>' +
                '<div style="font-size:18px;opacity:.75;margin-bottom:22px;">Обирай українське кіно!</div>';

            sources.forEach(function (source, index) {
                content += '<div class="selector ukcinema-source" data-index="' + index + '" ' +
                    'style="padding:18px 20px;margin:12px 0;background:#252525;border-radius:12px;">' +
                    '<div style="font-size:22px;font-weight:700;">' + source.title + '</div>' +
                    '<div style="font-size:16px;opacity:.7;margin-top:5px;">' + source.description + '</div>' +
                    '</div>';
            });

            html.html(content + '</div>');
            html.find('.ukcinema-source').off('hover:enter').on('hover:enter', function () {
                if (!destroyed) openSource(sources[Number($(this).attr('data-index'))]);
            });
        }

        this.create = function () { destroyed = false; render(); return this.render(); };
        this.render = function () { return html; };
        this.start = function () { destroyed = false; };
        this.pause = function () {};
        this.stop = function () {};
        this.destroy = function () {
            destroyed = true;
            html.find('.ukcinema-source').off('hover:enter');
            html.remove();
        };
    }

    function openPlugin() {
        if (!window.Lampa || !Lampa.Activity) return;
        Lampa.Activity.push({
            url: '',
            title: 'Українське кіно',
            component: PLUGIN,
            page: 1
        });
    }

    // Додаємо пункт безпосередньо до верхнього списку бокового меню.
    // Це надійніше для різних збірок Lampa, ніж покладатися лише на Menu.addButton.
    function addMenu() {
        if (!window.Lampa || !Lampa.Activity || !window.jQuery) return false;

        var menu = $('.menu .menu__list').eq(0);
        if (!menu.length) return false;

        if (menu.find('.ukcinema-menu-item').length) {
            window[MENU_FLAG] = true;
            return true;
        }

        var button = $(
            '<li class="menu__item selector ukcinema-menu-item">' +
                '<div class="menu__ico">' +
                    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">' +
                        '<path fill="currentColor" d="M12 2 22 8v8l-10 6L2 16V8zm0 2.3L5 8.5l7 4.2 7-4.2zM4 10.2v4.7l7 4.2v-4.7zm16 0-7 4.2v4.7l7-4.2z"/>' +
                    '</svg>' +
                '</div>' +
                '<div class="menu__text">Українське кіно</div>' +
            '</li>'
        );

        button.on('hover:enter click', function (event) {
            if (event && event.preventDefault) event.preventDefault();
            openPlugin();
        });

        menu.append(button);
        window[MENU_FLAG] = true;
        return true;
    }

    function init() {
        if (!window.Lampa || !Lampa.Component || !Lampa.Activity) return;

        if (!Lampa.Component.get || !Lampa.Component.get(PLUGIN)) {
            Lampa.Component.add(PLUGIN, CinemaScreen);
        }

        // Меню може створюватися пізніше за appready — повторюємо спроби,
        // але зупиняємо таймер одразу після успішного додавання.
        if (addMenu()) return;

        var attempts = 0;
        var timer = setInterval(function () {
            attempts++;
            if (addMenu() || attempts >= 40) clearInterval(timer);
        }, 500);
    }

    if (window.appready) {
        init();
    } else if (window.Lampa && Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
        Lampa.Listener.follow('app', function (event) {
            if (event.type === 'ready') init();
        });
    } else {
        var attempts = 0;
        var wait = setInterval(function () {
            attempts++;
            if (window.Lampa && Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
                clearInterval(wait);
                if (window.appready) init();
                else Lampa.Listener.follow('app', function (event) {
                    if (event.type === 'ready') init();
                });
            } else if (attempts >= 40) {
                clearInterval(wait);
            }
        }, 250);
    }
})();
