/* ================================================ */
/* MEGA POLYBAG - assets/js/site.js                 */
/* Component loader, FAQ accordion, slider, UX      */
/* ================================================ */

(function () {
  function loadComponent(file, placeholderId) {
    var target = document.getElementById(placeholderId);
    if (!target) return;

    fetch(file)
      .then(function (res) {
        if (!res.ok) throw new Error(file + ' failed');
        return res.text();
      })
      .then(function (html) {
        target.innerHTML = html;

        target.querySelectorAll('script').forEach(function (oldScript) {
          var newScript = document.createElement('script');
          newScript.textContent = oldScript.textContent;
          document.body.appendChild(newScript);
          oldScript.remove();
        });
      })
      .catch(function (err) {
        console.error('Component load error:', err);
      });
  }

  function initFaq() {
    document.querySelectorAll('.faq-question').forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', function () {
        var answer = btn.nextElementSibling;
        var icon = btn.querySelector('.faq-icon');
        var isOpen = btn.classList.contains('active');

        document.querySelectorAll('.faq-answer').forEach(function (a) {
          a.style.maxHeight = '0px';
          a.style.padding = '0 20px';
        });

        document.querySelectorAll('.faq-icon').forEach(function (i) {
          i.textContent = '+';
        });

        document.querySelectorAll('.faq-question').forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-expanded', 'false');
        });

        if (!isOpen && answer) {
          answer.style.maxHeight = answer.scrollHeight + 36 + 'px';
          answer.style.padding = '15px 20px';
          if (icon) icon.textContent = '-';
          btn.classList.add('active');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function initSlider() {
    var slides = document.querySelectorAll('.slide');
    var dots = document.querySelectorAll('.dot');
    var titleEl = document.getElementById('slideTitle');
    var sliderEl = document.querySelector('.hero-slider');
    if (!slides.length) return;

    var current = 0;
    var interval;
    var titles = [];
    var touchStartX = 0;

    slides.forEach(function (s) {
      titles.push(s.getAttribute('data-title') || '');
    });

    function goTo(n) {
      slides[current].classList.remove('active');
      if (dots[current]) dots[current].classList.remove('active');

      current = (n + slides.length) % slides.length;

      slides[current].classList.add('active');
      if (dots[current]) dots[current].classList.add('active');
      if (titleEl) titleEl.textContent = titles[current];
    }

    function startAuto() {
      stopAuto();
      interval = setInterval(function () {
        goTo(current + 1);
      }, 3800);
    }

    function stopAuto() {
      if (interval) clearInterval(interval);
    }

    window.goToSlide = function (n) {
      stopAuto();
      goTo(n);
      startAuto();
    };

    if (sliderEl) {
      sliderEl.addEventListener('mouseenter', stopAuto);
      sliderEl.addEventListener('mouseleave', startAuto);
      sliderEl.addEventListener('focusin', stopAuto);
      sliderEl.addEventListener('focusout', startAuto);
    }

    var slidesContainer = document.querySelector('.slides');
    if (slidesContainer) {
      slidesContainer.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      slidesContainer.addEventListener('touchend', function (e) {
        var diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
          stopAuto();
          goTo(diff > 0 ? current + 1 : current - 1);
          startAuto();
        }
      }, { passive: true });
    }

    startAuto();
  }

  function initBackToTop() {
    var btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.setAttribute('type', 'button');
    btn.innerHTML = '&#8593;';
    btn.style.cssText = 'display:none;position:fixed;bottom:90px;right:24px;z-index:9998;width:44px;height:44px;border-radius:50%;background:#0d2d62;color:#ffa13b;border:2px solid #f08b23;font-size:20px;cursor:pointer;box-shadow:0 4px 12px rgba(13,45,98,0.28);transition:opacity 0.25s,transform 0.25s;';
    document.body.appendChild(btn);

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', function () {
      if (window.scrollY > 320) {
        btn.style.display = 'flex';
        btn.style.alignItems = 'center';
        btn.style.justifyContent = 'center';
      } else {
        btn.style.display = 'none';
      }
    }, { passive: true });
  }

  loadComponent('/components/whatsapp-float.html', 'wa-float-placeholder');
  loadComponent('/components/header.html', 'header-placeholder');
  loadComponent('/components/footer.html', 'footer-placeholder');
  initFaq();
  initSlider();
  initBackToTop();
})();
