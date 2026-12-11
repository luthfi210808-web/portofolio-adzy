(() => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  document.documentElement.classList.add('js');

  /* ---------- DATA (mudah diganti) ---------- */
  const hardSkills = [
    { icon: 'network', title: 'Crimping Kabel UTP RJ45', desc: 'Membuat kabel jaringan LAN dengan konektor RJ45 sesuai standar.', tag: 'Jaringan' },
    { icon: 'monitor', title: 'Mengoperasikan Komputer', desc: 'Menggunakan dan merawat perangkat komputer untuk kebutuhan kerja harian.', tag: 'Perangkat' },
    { icon: 'table', title: 'Microsoft Word & Excel', desc: 'Menyusun dokumen, mengolah data, tabel, dan laporan.', tag: 'Perkantoran' },
    { icon: 'archive', title: 'Administrasi Digital', desc: 'Mengelola surat dan dokumen secara digital dengan rapi.', tag: 'Administrasi' },
    // Contoh tambahan, aktifkan atau sesuaikan dengan kemampuanmu:
    // { icon: 'server', title: 'Computer Networking', desc: 'Dasar konsep dan konfigurasi jaringan komputer.', tag: 'Jaringan' },
  ];

  const softSkills = [
    { icon: 'message-circle', label: 'Communication' },
    { icon: 'users', label: 'Teamwork' },
    { icon: 'lightbulb', label: 'Problem Solving' },
    { icon: 'clock', label: 'Time Management' },
  ];

  const projects = [
    { icon: 'plug', title: 'Praktik Kabel Jaringan LAN', desc: 'Pembuatan kabel jaringan LAN dengan konektor RJ45 selama PKL.', tags: ['RJ45', 'LAN'] },
    { icon: 'scan', title: 'Pemindaian Dokumen Pegawai', desc: 'Membantu pemindaian dan pengarsipan dokumen pegawai secara digital.', tags: ['Digitalisasi', 'Arsip'] },
    { icon: 'qr-code', title: 'Pendataan Barang BMN', desc: 'Pendataan dan pemindaian barcode barang Milik Negara.', tags: ['Barcode', 'BMN'] },
  ];

  /* ---------- RENDER ---------- */
  const renderCards = (items, tpl, target) => {
    $(target).innerHTML = items.map((item, i) => tpl(item, i)).join('');
  };

  renderCards(hardSkills, (s, i) => `
    <article class="skill-card reveal" style="--d:${i * 80}ms">
      <div class="icon-box"><i data-lucide="${s.icon}"></i></div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <span class="tag">${s.tag}</span>
    </article>`, '#hardSkills');

  renderCards(softSkills, (s, i) => `
    <span class="soft-chip reveal" style="--d:${i * 80}ms"><i data-lucide="${s.icon}"></i>${s.label}</span>`, '#softSkills');

  renderCards(projects, (p, i) => `
    <article class="skill-card reveal" style="--d:${i * 80}ms">
      <div class="icon-box"><i data-lucide="${p.icon}"></i></div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    </article>`, '#projectGrid');

  if (window.lucide) lucide.createIcons();

  /* ---------- LOADER ---------- */
  const loader = $('#loader');
  const hideLoader = () => loader.classList.add('hide');
  window.addEventListener('load', () => setTimeout(hideLoader, 350));
  setTimeout(hideLoader, 3000);

  /* ---------- THEME ---------- */
  const root = document.documentElement;
  const storage = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* abaikan */ } },
  };
  const savedTheme = storage.get('theme');
  if (savedTheme) root.dataset.theme = savedTheme;

  $('#themeToggle').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    storage.set('theme', next);
  });

  /* ---------- NAVBAR, MOBILE MENU & INDICATOR ---------- */
  const navbar = $('#navbar');
  const backBtn = $('#backToTop');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    backBtn.classList.toggle('show', window.scrollY > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const menuBtn = $('#menuToggle');
  const navLinks = $('#navLinks');
  const setMenu = (open) => {
    navLinks.classList.toggle('open', open);
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  $$('a', navLinks).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  const links = $$('a', navLinks);
  const indicator = $('#navIndicator');
  const moveIndicator = (link) => {
    if (!link) { indicator.style.width = '0px'; return; }
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
  };
  const setActive = (id) => {
    links.forEach(l => {
      const on = l.getAttribute('href') === `#${id}`;
      l.classList.toggle('active', on);
      if (on) moveIndicator(l);
    });
  };
  const sectionIO = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => sectionIO.observe(s));

  window.addEventListener('resize', () => moveIndicator($('.nav-links a.active')));
  window.addEventListener('load', () => setActive('home'));
  setActive('home');

  /* ---------- SCROLL REVEAL ---------- */
  const revealIO = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => revealIO.observe(el));

  /* ---------- CONTACT FORM VALIDATION ---------- */
  const form = $('#contactForm');
  const status = $('#formStatus');
  const rules = {
    name: v => v.trim().length >= 3 || 'Nama minimal 3 karakter.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Masukkan alamat email yang valid.',
    message: v => v.trim().length >= 10 || 'Pesan minimal 10 karakter.',
  };
  const fields = $$('input, textarea', form);

  const validateField = (input) => {
    const field = input.closest('.field');
    const result = rules[input.name](input.value);
    const ok = result === true;
    field.classList.toggle('invalid', !ok);
    field.querySelector('.error').textContent = ok ? '' : result;
    return ok;
  };

  fields.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.closest('.field').classList.contains('invalid')) validateField(input);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const results = fields.map(validateField);
    if (!results.every(Boolean)) {
      status.className = 'form-status';
      status.textContent = 'Periksa kembali isian yang belum sesuai.';
      fields.find(f => f.closest('.field').classList.contains('invalid')).focus();
      return;
    }
    status.className = 'form-status ok';
    status.textContent = 'Pesan lolos validasi. Form ini belum terhubung ke backend, jadi pesan belum terkirim. Silakan hubungi saya lewat WhatsApp atau email.';
    form.reset();
  });

  /* ---------- FOOTER ---------- */
  $('#year').textContent = new Date().getFullYear();
})();
