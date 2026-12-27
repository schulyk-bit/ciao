
(function () {
    'use strict';

    var PLUGIN = 'ukrainian_cinema';
    if (window[PLUGIN + '_ready']) return;
    window[PLUGIN + '_ready'] = true;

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

    function CinemaScreen(object) {
        var html = $('<div class="ukcinema-screen"></div>');
        var destroyed = false;

        function render() {
            var content = '';

            content += '<div style="padding:25px;color:white">';
            content += '<h1>🇺🇦 Українське кіно</h1>';
            content += '<div style="font-size:20px;margin-bottom:25px">';
            content += 'Обирай українське кіно!';
            content += '</div>';

            sources.forEach(function (source, index) {
                content +=
                    '<div class="selector ukcinema-source" ' +
                    'data-index="' + index + '" ' +
                    'style="padding:20px;margin:12px 0;' +
                    'background:#252525;border-radius:12px;">' +
                    '<div style="font-size:24px;font-weight:bold">' +
                    source.title + '</div>' +
                    '<div style="font-size:17px;opacity:.7">' +
                    source.description + '</div>' +
                    '</div>';
            });

            content += '</div>';
            html.html(content);

            html.find('.ukcinema-source').on(
                'hover:enter',
                function () {
                    var index = Number($(this).attr('data-index'));
                    var source = sources[index];

                    if (!source) return;

                    if (Lampa.Platform &&
                        typeof Lampa.Platform.openURL === 'function') {
                        Lampa.Platform.openURL(source.url);
                    } else {
                        Lampa.Noty.show(
                            'Відкрий сайт у браузері: ' + source.url
                        );
                    }
                }
            );
        }

        this.create = function () {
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

    function addMenu() {
        if (window[PLUGIN + '_menu']) return;

        var action = function () {
            Lampa.Activity.push({
                url: '',
                title: 'Українське кіно',
                component: PLUGIN,
                page: 1
            });
        };

        if (Lampa.Menu &&
            typeof Lampa.Menu.addButton === 'function') {
            Lampa.Menu.addButton(
                '',
                '🇺🇦 Українське кіно',
                action
            );
        } else {
            var menu = $('.menu .menu__list').eq(0);

            if (!menu.length) return;

            var button = $(
                '<li class="menu__item selector">' +
                '<div class="menu__text">🇺🇦 Українське кіно</div>' +
                '</li>'
            );

            button.on('hover:enter', action);
            menu.append(button);
        }

        window[PLUGIN + '_menu'] = true;
    }

    function init() {
        if (!window.Lampa || !Lampa.Component) return;

        if (!Lampa.Component.get ||
            !Lampa.Component.get(PLUGIN)) {
            Lampa.Component.add(PLUGIN, CinemaScreen);
        }

        addMenu();

        if (Lampa.Noty) {
            Lampa.Noty.show('Українське кіно активовано');
        }
    }

    if (window.appready) {
        init();
    } else {
        Lampa.Listener.follow('app', function (event) {
            if (event.type === 'ready') {
                init();
            }
        });
    }
})();
