/*
 * Тест виконання стороннього плагіна для Lampa.
 * Не додає кнопок і не змінює налаштування.
 */
(function () {
    'use strict';

    var attempts = 0;
    var timer = setInterval(function () {
        attempts++;

        if (window.Lampa && window.Lampa.Noty &&
            typeof window.Lampa.Noty.show === 'function') {
            clearInterval(timer);
            window.Lampa.Noty.show('ТЕСТ ПЛАГІНА ПРАЦЮЄ');
            console.log('[Lampa plugin test] JavaScript executed successfully');
        } else if (attempts >= 120) {
            clearInterval(timer);
            console.log('[Lampa plugin test] Lampa.Noty was not available');
        }
    }, 500);
})();
