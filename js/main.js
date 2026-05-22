/* ================================================================
   FONDO ANIMADO — Paleta Chicle Etéreo
   (basado en el efecto rainbow de @SylvainGarnot, adaptado)
   Se inyecta ANTES de cualquier otro contenido para quedar detrás
   ================================================================ */
(function () {
  /* Paleta: Rosa Intenso · Rosa Medio · Lavanda · Azul Bruma */
  var combos = [
    ['#f74780', '#9fbcd3', '#e8b0cd'],   /* 1 Rosa · Azul · Lavanda  */
    ['#f74780', '#e8b0cd', '#9fbcd3'],   /* 2 Rosa · Lavanda · Azul  */
    ['#e8b0cd', '#f74780', '#9fbcd3'],   /* 3 Lavanda · Rosa · Azul  */
    ['#e8b0cd', '#9fbcd3', '#f74780'],   /* 4 Lavanda · Azul · Rosa  */
    ['#9fbcd3', '#e8b0cd', '#f74780'],   /* 5 Azul · Lavanda · Rosa  */
    ['#9fbcd3', '#f74780', '#e8b0cd']    /* 6 Azul · Rosa · Lavanda  */
  ];

  var LENGTH   = 25;
  var ANIM     = 45; /* segundos */
  var BASE_CLR = '#ffe4ec';

  /* Contenedor fijo detrás de todo */
  var wrap = document.createElement('div');
  wrap.id = 'xv-bg-container';

  /* 25 franjas animadas */
  for (var i = 1; i <= LENGTH; i++) {
    var c        = combos[(i - 1) % 6];
    var duration = (ANIM - ANIM / LENGTH / 2 * i).toFixed(2);
    var delay    = -(i / LENGTH * ANIM).toFixed(2);

    var ray = document.createElement('div');
    ray.className = 'xv-ray';
    ray.style.cssText = [
      'box-shadow:',
      '-130px 0 80px 40px ' + BASE_CLR + ',',
      ' -50px 0 50px 25px ' + c[0]     + ',',
      '    0  0 50px 25px ' + c[1]     + ',',
      '  50px 0 50px 25px ' + c[2]     + ',',
      ' 130px 0 80px 40px ' + BASE_CLR + ';',
      'animation:' + duration + 's linear infinite xv-slide;',
      'animation-delay:' + delay + 's;'
    ].join('');
    wrap.appendChild(ray);
  }

  /* Difusor inferior */
  var h = document.createElement('div');
  h.className = 'xv-h';
  wrap.appendChild(h);

  /* Difusor lateral izquierdo */
  var v = document.createElement('div');
  v.className = 'xv-v';
  wrap.appendChild(v);

  /* Insertar al inicio del body para que quede en z-index 0 */
  document.addEventListener('DOMContentLoaded', function () {
    document.body.insertBefore(wrap, document.body.firstChild);

    /* Reemplazar el flip-hint genérico con texto elegante sin emoji */
    var hint = document.querySelector('.flip-hint');
    if (hint) {
      hint.textContent = 'Toca para ver el evento';
    }
  });
})();

/* ================================================================
   main.js — XV años (plantilla limpia)
   ================================================================
   COSAS QUE DEBES EDITAR:
   1. Busca "FECHA DEL EVENTO" y pon la fecha correcta
   ================================================================ */

(function ($) {
  'use strict';

  /* ----------------------------------------------------------------
     AOS (animaciones al hacer scroll)
  ---------------------------------------------------------------- */
  AOS.init({ duration: 800, easing: 'slide' });

  /* ----------------------------------------------------------------
     Parallax de fondo
  ---------------------------------------------------------------- */
  $(window).stellar({
    responsive: true,
    parallaxBackgrounds: true,
    parallaxElements: true,
    horizontalScrolling: false,
    hideDistantElements: false,
    scrollProperty: 'scroll'
  });

  /* ----------------------------------------------------------------
     Altura completa en elementos .js-fullheight
  ---------------------------------------------------------------- */
  function fullHeight() {
    $('.js-fullheight').css('height', $(window).height());
    $(window).resize(function () {
      $('.js-fullheight').css('height', $(window).height());
    });
  }
  fullHeight();

  /* ----------------------------------------------------------------
     Scrollax
  ---------------------------------------------------------------- */
  $.Scrollax();

  /* ----------------------------------------------------------------
     Menú hamburguesa
  ---------------------------------------------------------------- */
  $('body').on('click', '.js-fh5co-nav-toggle', function () {
    $(this).toggleClass('active');
  });

  /* ----------------------------------------------------------------
     Scroll suave al hacer clic en links del navbar
  ---------------------------------------------------------------- */
  $(document).on('click', '#ftco-nav a[href^="#"]', function (e) {
    e.preventDefault();
    var target = $($.attr(this, 'href'));
    if (target.length) {
      $('html, body').animate({ scrollTop: target.offset().top - 70 }, 500);
    }
  });

  /* ----------------------------------------------------------------
     Navbar: cambia de estilo al hacer scroll
  ---------------------------------------------------------------- */
  $(window).scroll(function () {
    var st = $(this).scrollTop();
    var navbar = $('.ftco_navbar');
    navbar.toggleClass('scrolled', st > 150);
    navbar.toggleClass('awake', st > 350);
    if (st < 350) navbar.removeClass('awake').addClass('sleep');
    if (st < 150) navbar.removeClass('scrolled sleep');
  });

  /* ----------------------------------------------------------------
     Contador animado (si lo usas en alguna sección)
  ---------------------------------------------------------------- */
  $('#section-counter, .hero-wrap, .ftco-counter').waypoint(function (direction) {
    if (direction === 'down' && !$(this.element).hasClass('ftco-animated')) {
      var step = $.animateNumber.numberStepFactories.separator(',');
      $('.number').each(function () {
        var $this = $(this);
        $this.animateNumber({ number: $this.data('number'), numberStep: step }, 7000);
      });
    }
  }, { offset: '95%' });

  /* ----------------------------------------------------------------
     Animaciones de contenido con waypoints
  ---------------------------------------------------------------- */
  $('.ftco-animate').waypoint(function (direction) {
    if (direction === 'down' && !$(this.element).hasClass('ftco-animated')) {
      $(this.element).addClass('item-animate');
      setTimeout(function () {
        $('body .ftco-animate.item-animate').each(function (k) {
          var el = $(this);
          setTimeout(function () {
            var effect = el.data('animate-effect') || 'fadeInUp';
            el.addClass(effect + ' ftco-animated').removeClass('item-animate');
          }, k * 50, 'easeInOutExpo');
        });
      }, 100);
    }
  }, { offset: '95%' });

  /* ----------------------------------------------------------------
     Video de YouTube en el hero (fondo)
  ---------------------------------------------------------------- */
  $('.player').mb_YTPlayer();

  /* ----------------------------------------------------------------
     CUENTA REGRESIVA
     *** CAMBIA ESTA FECHA POR LA DEL EVENTO ***
  ---------------------------------------------------------------- */
  var eventDate = new Date('1 January 2026 19:00:00 GMT-06:00').getTime(); // <-- FECHA DEL EVENTO

  function makeTimer() {
    var now = new Date().getTime();
    var timeLeft = Math.max(0, Math.floor((eventDate - now) / 1000));

    var days    = Math.floor(timeLeft / 86400);
    var hours   = String(Math.floor((timeLeft % 86400) / 3600)).padStart(2, '0');
    var minutes = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, '0');
    var seconds = String(timeLeft % 60).padStart(2, '0');

    $('#days').html(days + '<span>Días</span>');
    $('#hours').html(hours + '<span>Horas</span>');
    $('#minutes').html(minutes + '<span>Minutos</span>');
    $('#seconds').html(seconds + '<span>Segundos</span>');
  }
  setInterval(makeTimer, 1000);
  makeTimer(); // ejecutar de inmediato para evitar el "parpadeo" inicial

})(jQuery);


/* ================================================================
   Galería popup con Magnific Popup
================================================================ */
$(document).ready(function () {
  $('.popup-image').magnificPopup({
    type: 'image',
    gallery: { enabled: true },
    mainClass: 'mfp-fade',
    removalDelay: 300,
    closeOnContentClick: true,
    closeBtnInside: false
  });
});


/* ================================================================
   Tarjeta giratoria (flip card)
================================================================ */
document.addEventListener('DOMContentLoaded', function () {
  var flipCard = document.querySelector('.flip-card');
  if (!flipCard) return;
  flipCard.addEventListener('click', function () {
    flipCard.classList.toggle('flipped');
  });
  flipCard.addEventListener('touchstart', function () {
    flipCard.classList.toggle('flipped');
  }, { passive: true });
});


/* ================================================================
   Animaciones de entrada con IntersectionObserver
================================================================ */
document.addEventListener('DOMContentLoaded', function () {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('mostrar');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.animar-entrada').forEach(function (el) {
    observer.observe(el);
  });
});


/* ================================================================
   OVERLAY DE BIENVENIDA + AUDIO
   El audio NO puede reproducirse automáticamente en navegadores
   modernos sin interacción del usuario. Este overlay es la solución:
   el usuario toca una vez → se cierra el overlay → suena la música.
================================================================ */
document.addEventListener('DOMContentLoaded', function () {
  var overlay = document.getElementById('welcome-overlay');
  var audio   = document.getElementById('audio-xv');
  if (!overlay || !audio) return;

  function activar() {
    // Iniciar audio
    audio.volume = 0.5;
    audio.play().catch(function (e) {
      console.warn('Audio bloqueado por el navegador:', e);
    });

    // Animar la salida del overlay
    overlay.classList.add('hide');
    setTimeout(function () {
      overlay.style.display = 'none';
    }, 800);

    overlay.removeEventListener('click',      activar);
    overlay.removeEventListener('touchstart', activar);
  }

  overlay.addEventListener('click',      activar);
  overlay.addEventListener('touchstart', activar, { passive: true });
});