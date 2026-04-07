    (function () {
      const header = document.querySelector('.header');
      const burger = document.querySelector('.burger');
      const mobileLinks = document.querySelectorAll('.mobile-nav a, .mobile-panel .btn');

      if (burger && header) {
        burger.addEventListener('click', function () {
          const isOpen = header.classList.toggle('is-open');
          burger.setAttribute('aria-expanded', String(isOpen));
          document.body.style.overflow = isOpen ? 'hidden' : '';
        });
      }

      mobileLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          header.classList.remove('is-open');
          if (burger) burger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });

      const faqItems = document.querySelectorAll('.faq-item');

      faqItems.forEach(function (item) {
        const button = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        button.addEventListener('click', function () {
          const isOpen = item.classList.contains('is-open');

          faqItems.forEach(function (otherItem) {
            otherItem.classList.remove('is-open');
            const otherButton = otherItem.querySelector('.faq-question');
            const otherAnswer = otherItem.querySelector('.faq-answer');
            otherButton.setAttribute('aria-expanded', 'false');
            otherAnswer.style.maxHeight = null;
          });

          if (!isOpen) {
            item.classList.add('is-open');
            button.setAttribute('aria-expanded', 'true');
            answer.style.maxHeight = answer.scrollHeight + 'px';
          }
        });
      });

      const track = document.getElementById('reviewsTrack');
      const slides = track ? Array.from(track.children) : [];
      const dotsWrap = document.getElementById('reviewDots');
      const prevBtn = document.getElementById('prevReview');
      const nextBtn = document.getElementById('nextReview');
      let currentIndex = 0;
      let autoPlay = null;

      function updateSlider(index) {
        if (!track || !slides.length) return;
        currentIndex = (index + slides.length) % slides.length;
        track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
        const dots = dotsWrap ? dotsWrap.querySelectorAll('.dot') : [];
        dots.forEach(function (dot, dotIndex) {
          dot.classList.toggle('is-active', dotIndex === currentIndex);
          dot.setAttribute('aria-current', dotIndex === currentIndex ? 'true' : 'false');
        });
      }

      function startAutoPlay() {
        stopAutoPlay();
        autoPlay = window.setInterval(function () {
          updateSlider(currentIndex + 1);
        }, 5200);
      }

      function stopAutoPlay() {
        if (autoPlay) {
          window.clearInterval(autoPlay);
          autoPlay = null;
        }
      }

      if (slides.length && dotsWrap) {
        slides.forEach(function (_, index) {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'dot' + (index === 0 ? ' is-active' : '');
          dot.setAttribute('aria-label', 'Перейти к отзыву ' + (index + 1));
          dot.setAttribute('aria-current', index === 0 ? 'true' : 'false');
          dot.addEventListener('click', function () {
            updateSlider(index);
            startAutoPlay();
          });
          dotsWrap.appendChild(dot);
        });

        if (prevBtn) {
          prevBtn.addEventListener('click', function () {
            updateSlider(currentIndex - 1);
            startAutoPlay();
          });
        }

        if (nextBtn) {
          nextBtn.addEventListener('click', function () {
            updateSlider(currentIndex + 1);
            startAutoPlay();
          });
        }

        track.addEventListener('mouseenter', stopAutoPlay);
        track.addEventListener('mouseleave', startAutoPlay);
        track.addEventListener('focusin', stopAutoPlay);
        track.addEventListener('focusout', startAutoPlay);
        startAutoPlay();
      }

      const revealItems = document.querySelectorAll('[data-reveal]');

      if ('IntersectionObserver' in window && revealItems.length) {
        const observer = new IntersectionObserver(function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });

        revealItems.forEach(function (item) {
          observer.observe(item);
        });
      } else {
        revealItems.forEach(function (item) {
          item.classList.add('is-visible');
        });
      }

      const form = document.getElementById('contactForm');
      const statusBox = document.getElementById('formStatus');

      if (form && statusBox) {
        form.addEventListener('submit', function (event) {
          event.preventDefault();

          const name = form.querySelector('#name');
          const phone = form.querySelector('#phone');
          const service = form.querySelector('#service');
          const consent = form.querySelector('#consent');

          const trimmedName = name.value.trim();
          const trimmedPhone = phone.value.trim();
          const phoneDigits = trimmedPhone.replace(/\D/g, '');

          let error = '';

          if (trimmedName.length < 2) {
            error = 'Пожалуйста, укажите имя.';
          } else if (phoneDigits.length < 10) {
            error = 'Пожалуйста, введите корректный номер телефона.';
          } else if (!service.value) {
            error = 'Выберите нужную услугу.';
          } else if (!consent.checked) {
            error = 'Нужно подтвердить согласие на обработку заявки.';
          }

          if (error) {
            statusBox.className = 'form-status is-error';
            statusBox.textContent = error;
            return;
          }

          statusBox.className = 'form-status is-success';
          statusBox.textContent = 'Спасибо! Заявка принята. Мы свяжемся с вами в ближайшее время.';
          form.reset();
        });
      }

      const anchorLinks = document.querySelectorAll('a[href^="#"]');

      anchorLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
          const targetId = link.getAttribute('href');
          if (!targetId || targetId === '#') return;
          const target = document.querySelector(targetId);
          if (!target) return;

          event.preventDefault();
          const offset = header ? header.offsetHeight + 10 : 0;
          const top = target.getBoundingClientRect().top + window.pageYOffset - offset;

          window.scrollTo({ top: top, behavior: 'smooth' });
        });
      });
    })();
  