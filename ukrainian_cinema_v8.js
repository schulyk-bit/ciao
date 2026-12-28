(function () {
    'use strict';

    function startPlugin() {
        if (window.ukrainian_cinema_v8_ready) return;
        window.ukrainian_cinema_v8_ready = true;

        var componentName = 'ukrainian_cinema_v8';
        var sources = [
            { title: 'UAkino', url: 'https://uakino.best/ua/' },
            { title: 'UAFix', url: 'https://uafix.net/' },
            { title: 'UASerials', url: 'https://uaserials.my/' }
        ];

        function Cinema() {
            var html = $('<div class="ukcinema-v8"></div>');
            this.create = function () {
                var body = $('<div style="padding:24px"></div>');
                body.append($('<div style="font-size:26px;margin-bottom:18px;color:#fff">🇺🇦 Українське кіно</div>'));
                sources.forEach(function (source) {
                    var item = $('<div class="selector" style="padding:18px;margin:8px 0;background:rgba(255,255,255,.08);border-radius:8px;color:#fff;font-size:21px"></div>');
                    item.text(source.title);
                    item.on('hover:enter', function () {
                        if (Lampa.Platform && typeof Lampa.Platform.openURL === 'function') {
                            Lampa.Platform.openURL(source.url);
                        } else {
                            window.open(source.url, '_blank');
                        }
                    });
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

        Lampa.Component.add(componentName, Cinema);

        var button = $('<li class="menu__item selector"><div class="menu__ico"><span style="font-size:30px">🇺🇦</span></div><div class="menu__text">Українське кіно</div></li>');
        button.on('hover:enter', function () {
            Lampa.Activity.push({
                url: '',
                title: 'Українське кіно',
                component: componentName,
                page: 1
            });
        });

        $('.menu .menu__list').eq(0).append(button);
    }

    if (!window.Lampa) return;

    if (window.appready) {
        startPlugin();
    } else {
        Lampa.Listener.follow('app', function (event) {
            if (event.type === 'ready') startPlugin();
        });
    }
})();