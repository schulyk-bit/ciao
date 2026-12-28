(function () {
    'use strict';

    if (!window.Lampa) return;
    if (window.ukrainian_cinema_v10_ready) return;
    window.ukrainian_cinema_v10_ready = true;

    var componentName = 'ukrainian_cinema_v10';
    var sources = [
        { title: 'UAkino', url: 'https://uakino.best/ua/' },
        { title: 'UAFix', url: 'https://uafix.net/' },
        { title: 'UASerials', url: 'https://uaserials.my/' }
    ];

    function Cinema() {
        var html = $('<div class="ukcinema-v10"></div>');
        var items = [];

        this.create = function () {
            var body = $('<div style="padding:24px"></div>');
            body.append('<div style="font-size:26px;margin-bottom:18px;color:#fff">🇺🇦 Українське кіно</div>');

            sources.forEach(function (source) {
                var item = $('<div class="selector" style="padding:18px;margin:8px 0;background:rgba(255,255,255,.08);border-radius:8px;color:#fff;font-size:21px"></div>');
                item.text(source.title);
                item.on('hover:enter', function () {
                    if (window.Lampa && Lampa.Platform && typeof Lampa.Platform.openURL === 'function') {
                        Lampa.Platform.openURL(source.url);
                    } else {
                        window.open(source.url, '_blank');
                    }
                });
                items.push(item);
                body.append(item);
            });

            html.empty().append(body);
            return this.render();
        };

        this.start = function () {
            Lampa.Controller.add('content', {
                invisible: true,
                toggle: function () {
                    Lampa.Controller.collectionSet(html);
                    Lampa.Controller.collectionFocus(false, html);
                },
                left: function () { Lampa.Controller.toggle('menu'); },
                up: function () { Lampa.Controller.toggle('head'); },
                back: function () { Lampa.Activity.backward(); }
            });
            Lampa.Controller.toggle('content');
        };

        this.pause = function () {};
        this.stop = function () {};
        this.render = function () { return html; };
        this.destroy = function () {
            Lampa.Controller.remove('content');
            html.remove();
        };
    }

    Lampa.Component.add(componentName, Cinema);

    function addButton() {
        if ($('.ukcinema-v10-menu').length) return;
        var button = $('<li class="menu__item selector ukcinema-v10-menu"><div class="menu__ico"><span style="font-size:30px">🇺🇦</span></div><div class="menu__text">Українське кіно</div></li>');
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

    if (window.appready) addButton();
    else Lampa.Listener.follow('app', function (event) {
        if (event.type === 'ready') addButton();
    });
})();