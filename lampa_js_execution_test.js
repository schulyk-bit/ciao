/*
 * Мінімальна перевірка виконання JavaScript у вікні Lampa.
 * Не використовує API Lampa, jQuery або Noty.
 */
(function () {
    'use strict';

    var attempts = 0;
    var timer = setInterval(function () {
        attempts++;

        if (document && document.body) {
            clearInterval(timer);

            var banner = document.createElement('div');
            banner.id = 'lampa-js-execution-test';
            banner.textContent = 'ТЕСТ: JAVASCRIPT ВИКОНУЄТЬСЯ';
            banner.style.cssText = [
                'position:fixed',
                'z-index:2147483647',
                'top:20px',
                'left:20px',
                'right:20px',
                'padding:20px',
                'background:#16833b',
                'color:#ffffff',
                'font: bold 24px Arial,sans-serif',
                'text-align:center',
                'border:3px solid #ffffff',
                'border-radius:10px'
            ].join(';');

            document.body.appendChild(banner);
            console.log('[Lampa JS test] Script executed');
        } else if (attempts >= 120) {
            clearInterval(timer);
        }
    }, 500);
})();
