(function () {
  "use strict";

  /* ---------- Mobile menu ---------- */
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navClose = document.getElementById('nav-close');
  const navBackdrop = document.getElementById('nav-backdrop');

  function openMenu() {
    navMenu.classList.add('show-menu');
    navBackdrop.classList.add('show-backdrop');
  }
  function closeMenu() {
    navMenu.classList.remove('show-menu');
    navBackdrop.classList.remove('show-backdrop');
  }
  navToggle && navToggle.addEventListener('click', openMenu);
  navClose && navClose.addEventListener('click', closeMenu);
  navBackdrop && navBackdrop.addEventListener('click', closeMenu);
  document.querySelectorAll('.nav__link').forEach(function (l) {
    l.addEventListener('click', closeMenu);
  });

  /* ---------- Header shadow on scroll + scroll-to-top ---------- */
  const header = document.getElementById('header');
  const scrollUp = document.getElementById('scroll-up');
  window.addEventListener('scroll', function () {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 8);
    scrollUp.classList.toggle('show-scroll', y > 400);
  }, { passive: true });

  scrollUp.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Active nav link on scroll ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav__link[href^="#"]');
  const navObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      const id = entry.target.getAttribute('id');
      const link = document.querySelector('.nav__link[href="#' + id + '"]');
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach(function (l) { l.classList.remove('active-link'); });
        link.classList.add('active-link');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  sections.forEach(function (s) { navObserver.observe(s); });

  /* ---------- Reveal-on-scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { revealObserver.observe(el); });

  /* ---------- Terminal typewriter ---------- */
  const codeLines = [
    { html: '<span class="cw-key">const</span> <span class="cw-func">developer</span> <span class="cw-punct">=</span> <span class="cw-punct">{</span>' },
    { html: '&nbsp;&nbsp;name<span class="cw-punct">:</span> <span class="cw-str">"Sadaf Javed"</span><span class="cw-punct">,</span>' },
    { html: '&nbsp;&nbsp;role<span class="cw-punct">:</span> <span class="cw-str">"MERN Stack Developer"</span><span class="cw-punct">,</span>' },
    { html: '&nbsp;&nbsp;university<span class="cw-punct">:</span> <span class="cw-str">"UET Taxila"</span><span class="cw-punct">,</span>' },
    { html: '&nbsp;&nbsp;stack<span class="cw-punct">:</span> <span class="cw-punct">[</span><span class="cw-str">"React"</span><span class="cw-punct">,</span> <span class="cw-str">"Node"</span><span class="cw-punct">,</span> <span class="cw-str">"Express"</span><span class="cw-punct">,</span> <span class="cw-str">"MongoDB"</span><span class="cw-punct">],</span>' },
    { html: '&nbsp;&nbsp;automation<span class="cw-punct">:</span> <span class="cw-str">"Python"</span><span class="cw-punct">,</span>' },
    { html: '&nbsp;&nbsp;<span class="cw-comment">// always learning</span>' },
    { html: '<span class="cw-punct">};</span>' }
  ];

  const twEl = document.getElementById('typewriter');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderStatic() {
    twEl.innerHTML = codeLines.map(function (l, i) {
      return '<div><span class="ln">' + String(i + 1).padStart(2, '0') + '</span>' + l.html + '</div>';
    }).join('');
  }

  if (prefersReduced) {
    renderStatic();
  } else {
    let lineIdx = 0;
    function typeLine() {
      if (lineIdx >= codeLines.length) {
        const cursor = document.createElement('span');
        cursor.className = 'cw-cursor';
        twEl.appendChild(cursor);
        return;
      }
      const lineWrap = document.createElement('div');
      const lnNum = document.createElement('span');
      lnNum.className = 'ln';
      lnNum.textContent = String(lineIdx + 1).padStart(2, '0');
      lineWrap.appendChild(lnNum);

      const content = document.createElement('span');
      lineWrap.appendChild(content);
      twEl.appendChild(lineWrap);

      content.innerHTML = codeLines[lineIdx].html;
      content.style.opacity = '0';
      requestAnimationFrame(function () {
        content.style.transition = 'opacity .25s ease';
        content.style.opacity = '1';
      });

      lineIdx++;
      setTimeout(typeLine, 180);
    }
    const twObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          typeLine();
          twObserver.disconnect();
        }
      });
    }, { threshold: 0.3 });
    twObserver.observe(document.querySelector('.code-window'));
  }

  /* ---------- Contact form (mailto handoff) ---------- */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    const body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
    const mailto = 'mailto:sadafhssc234a@gmail.com'
      + '?subject=' + encodeURIComponent(subject || 'Portfolio inquiry from ' + name)
      + '&body=' + encodeURIComponent(body);

    window.location.href = mailto;
    status.textContent = 'Opening your email client…';
    status.classList.add('is-success');
    form.reset();
    setTimeout(function () {
      status.textContent = '';
      status.classList.remove('is-success');
    }, 4000);
  });

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

})();
