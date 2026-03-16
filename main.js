(() => {
  'use strict';

  /* ── HEADER SCROLL ── */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  /* ── BURGER MENU ── */
  const burger = document.querySelector('.burger');
  const navMobile = document.getElementById('navMobile');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    navMobile.classList.toggle('open');
    document.body.style.overflow = navMobile.classList.contains('open') ? 'hidden' : '';
  });
  navMobile.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      burger.classList.remove('open');
      navMobile.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ── SCROLL REVEAL ── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));

  /* ── HERO ENTRANCE ── */
  document.querySelectorAll('.hero .reveal, .hero .reveal-left, .hero .reveal-right').forEach((el, i) => {
    setTimeout(() => el.classList.add('in'), 200 + i * 130);
  });

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 85, behavior: 'smooth' });
    });
  });

  /* ── ACTIVE NAV ── */
  const sections = document.querySelectorAll('section[id]');
  const navAs = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 110) cur = s.id; });
    navAs.forEach(a => {
      a.style.color = a.getAttribute('href') === `#${cur}` ? 'var(--navy)' : '';
    });
  }, { passive: true });

  /* ── CONTACT FORM ── */
  const form = document.getElementById('contactForm');
  const formOk = document.getElementById('formOk');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button');
      btn.textContent = 'Enviando...';
      btn.disabled = true;
      setTimeout(() => {
        form.reset();
        btn.textContent = 'Enviar solicitud';
        btn.disabled = false;
        formOk.classList.add('show');
        setTimeout(() => formOk.classList.remove('show'), 6000);
      }, 1200);
    });
  }

  /* ── CHATBOT ── */
  const chatbotBtn = document.getElementById('chatbotBtn');
  const chatbotBox = document.getElementById('chatbotBox');
  const chatbotClose = document.getElementById('chatbotClose');

  chatbotBtn.addEventListener('click', () => {
    chatbotBox.classList.toggle('open');
  });
  chatbotClose.addEventListener('click', () => {
    chatbotBox.classList.remove('open');
  });

  /* ── CHATBOT SEND ── */
  const cbMessages = document.getElementById('cbMessages');
  const cbInput = document.getElementById('cbInput');
  const cbOptions = document.getElementById('cbOptions');

  function addMsg(text, type) {
    const div = document.createElement('div');
    div.className = `cb-msg cb-${type}`;
    div.textContent = text;
    cbMessages.appendChild(div);
    cbMessages.scrollTop = cbMessages.scrollHeight;
  }

  function botReply(userMsg) {
    setTimeout(() => {
      let reply = '¡Perfecto! Para preparar tu presupuesto, ¿cuántos metros cuadrados aproximadamente tiene el espacio?';
      if (userMsg.toLowerCase().includes('vivienda')) {
        reply = '¡Genial! Para una vivienda necesitamos saber los metros cuadrados y el número de habitaciones. ¿Puedes indicarnos?';
      } else if (userMsg.toLowerCase().includes('oficina')) {
        reply = 'Perfecto para una oficina. ¿Cuántos metros cuadrados tiene el espacio de trabajo?';
      } else if (userMsg.toLowerCase().includes('promotora') || userMsg.toLowerCase().includes('obra')) {
        reply = 'Excelente, somos el proveedor ideal para promotoras. ¿Cuántas unidades tiene la promoción?';
      } else if (userMsg.match(/\d+/)) {
        reply = '¡Gracias! Nuestro equipo te enviará un presupuesto personalizado en menos de 24h. Puedes también dejarnos tu email en el formulario de contacto. 📧';
      }
      addMsg(reply, 'bot');
    }, 700);
  }

  window.cbOption = function(text) {
    addMsg(text, 'user');
    cbOptions.style.display = 'none';
    botReply(text);
  };

  window.cbSend = function() {
    const val = cbInput.value.trim();
    if (!val) return;
    addMsg(val, 'user');
    cbInput.value = '';
    botReply(val);
  };

  cbInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') cbSend();
  });

  /* ── VIDEO PLACEHOLDER ── */
  const vpBtn = document.querySelector('.vp-play-btn');
  if (vpBtn) {
    vpBtn.addEventListener('click', () => {
      const placeholder = document.querySelector('.video-placeholder');
      placeholder.innerHTML = `
        <iframe
          style="width:100%;height:100%;border:none;border-radius:12px;"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
          allow="autoplay; encrypted-media"
          allowfullscreen>
        </iframe>`;
    });
  }

})();