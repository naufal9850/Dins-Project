
    // =============================================================
    // DATA PROGRAM : EDIT DI SINI
    // =============================================================

    const PROGRAMS = [

      // ── AQUAPONIK ─────────────────────────────────────────────
      {
        id:     'aquaponik',
        title:  'Aquaponik',
        tag:    'Pangan keluarga',
        active: true,
        image:  'assets/WhatsApp Image 2026-05-25 at 19.05.36.jpeg',
        tags:   ['Hemat Air', 'Tanpa Pestisida', 'Panen Ganda'],
        desc:   'Aquaponik adalah jantung dari sistem Dins Project. Ikan dan tanaman hidup berdampingan secara simbiosis sehingga terbentuk ekosistem kecil yang mandiri dan produktif.',
        tips: [
          { text: 'Mulai dengan ikan nila atau lele. Keduanya mudah dipelihara dan toleran terhadap perubahan kualitas air.' },
          { text: 'Sayuran berdaun (kangkung, bayam, selada) tumbuh sangat baik berkat nitrogen dari ikan.' },
          { text: 'Jaga pH air antara 6,8 sampai 7,2 untuk keseimbangan optimal antara ikan dan tanaman.' },
        ],
        gallery: [
          'assets/WhatsApp Image 2026-05-25 at 19.05.36.jpeg',
          'assets/WhatsApp Image 2026-05-26 at 19.32.01.jpeg',
          'assets/WhatsApp Image 2026-05-25 at 19.10.56.jpeg',
        ],
      },

      // ── BUDIDAYA IKAN ──────────────────────────────────────────
      {
        id:     'ikan',
        title:  'Budidaya Ikan',
        tag:    'Protein keluarga',
        active: true,
        image:  'assets/kolam-ikan.jpg',
        tags:   ['Lele Sangkuriang', 'Nila Merah', 'Bioflok'],
        desc:   'Kolam terpal atau kolam beton mini untuk membesarkan ikan konsumsi. Sumber protein segar langsung dari halaman belakang rumah.',
        tips: [
          { text: 'Sesuaikan ukuran kolam dengan jumlah ikan yang ditebar, dan pastikan sirkulasi air berjalan.' },
          { text: 'Integrasikan dengan maggot BSF sebagai pengganti sebagian pakan komersial.' },
          { text: 'Catat kepadatan tebar, pertumbuhan, dan konversi pakan untuk evaluasi tiap siklus.' },
        ],
        gallery: [
          'assets/kolam-ikan.jpg',
          'assets/WhatsApp Image 2026-05-25 at 19.10.20.jpeg',
        ],
      },

      // ── PETERNAKAN AYAM ────────────────────────────────────────
      {
        id:     'ayam',
        title:  'Peternakan Ayam',
        tag:    'Telur dan daging',
        active: true,
        image:  'assets/ayam.jpg',
        tags:   ['Ayam Kampung', 'Telur Segar', 'Pakan Fermentasi'],
        desc:   'Ternak ayam kampung untuk telur segar dan daging, dengan pakan yang dicampur sendiri dan kandang yang bersih.',
        tips: [
          { text: 'Kandang dengan ventilasi baik sangat penting. Hindari lokasi pengap untuk mencegah penyakit.' },
          { text: 'Suplemen jahe dan kunyit dalam pakan membantu menjaga imunitas alami ayam.' },
          { text: 'Maggot BSF segar adalah pakan tambahan yang tinggi protein dan disukai ayam.' },
        ],
        gallery: [
          'assets/ayam.jpg',
          'assets/ayam-2.jpg',
        ],
      },

    ];


    // =============================================================
    // DATA DETAIL TAG / PILL
    // Menggunakan MODAL YANG SAMA dengan detail program.
    // =============================================================

    const TAG_DETAILS = {
      'Hemat Air': {
        theme: 'water',
        title: 'Hemat Air',
        image: 'assets/WhatsApp Image 2026-05-26 at 19.32.01.jpeg',
        desc: 'Sistem aquaponik menggunakan sirkulasi air tertutup sehingga air dapat digunakan kembali antara kolam ikan dan tanaman.',
        tips: [
          { text: 'Air dari kolam ikan dialirkan ke area tanaman untuk dimanfaatkan kembali dalam satu siklus.' },
          { text: 'Periksa ketinggian air secara rutin dan tambahkan air hanya saat terjadi penguapan atau kehilangan air.' },
          { text: 'Gunakan media tanam dan saluran yang tidak mudah bocor agar sirkulasi tetap efisien.' }
        ],
        gallery: [
          'assets/WhatsApp Image 2026-05-25 at 19.05.36.jpeg',
          'assets/WhatsApp Image 2026-05-25 at 19.10.57.jpeg'
        ]
      },
      'Tanpa Pestisida': {
        theme: 'organic',
        title: 'Tanpa Pestisida',
        desc: 'Budidaya diarahkan pada pengelolaan tanaman yang sehat dengan meminimalkan penggunaan bahan kimia sintetis.',
        tips: [
          { text: 'Pantau tanaman secara berkala agar gangguan hama dapat diketahui sejak awal.' },
          { text: 'Jaga kebersihan area tanam dan pilih tanaman yang sesuai dengan kondisi lingkungan rumah.' },
          { text: 'Gunakan pendekatan perawatan alami dan mekanis terlebih dahulu sebelum mempertimbangkan perlakuan lain.' }
        ],
        gallery: [
          'assets/bedeng-sayur.jpg',
          'assets/media-tanam.jpg'
        ]
      },
      'Panen Ganda': {
        theme: 'harvest',
        title: 'Panen Ganda',
        desc: 'Satu sistem dapat menghasilkan lebih dari satu jenis hasil, misalnya ikan dan sayuran dalam aquaponik.',
        tips: [
          { text: 'Ikan menjadi salah satu hasil utama dari kolam dalam sistem aquaponik.' },
          { text: 'Tanaman memanfaatkan nutrisi dari air sehingga sayuran dapat dipanen dari sistem yang sama.' },
          { text: 'Integrasi ikan dan tanaman membantu memanfaatkan sumber daya secara lebih optimal.' }
        ],
        gallery: [
          'assets/WhatsApp Image 2026-05-26 at 19.32.01.jpeg',
          'assets/WhatsApp Image 2026-05-25 at 19.10.56.jpeg'
        ]
      },
      'Lele Sangkuriang': {
        theme: 'fish', title: 'Lele Sangkuriang',
        desc: 'Lele Sangkuriang merupakan salah satu pilihan ikan konsumsi yang dapat dibudidayakan di kolam rumah dengan pengelolaan yang baik.',
        tips: [
          { text: 'Gunakan kolam yang sesuai dengan jumlah ikan dan pastikan sirkulasi serta kualitas air terjaga.' },
          { text: 'Berikan pakan secara teratur dan sesuaikan jumlahnya dengan kondisi serta pertumbuhan ikan.' },
          { text: 'Catat pertumbuhan dan jumlah pakan untuk mengevaluasi hasil setiap siklus.' }
        ],
        gallery: []
      },
      'Nila Merah': {
        theme: 'fish', title: 'Nila Merah',
        desc: 'Nila merah dapat menjadi pilihan ikan konsumsi untuk kolam rumahan dengan pemantauan kualitas air dan pakan yang teratur.',
        tips: [
          { text: 'Jaga kualitas air dan hindari perubahan kondisi air secara mendadak.' },
          { text: 'Atur pemberian pakan berdasarkan ukuran dan jumlah ikan.' },
          { text: 'Pantau pertumbuhan ikan secara berkala untuk menentukan waktu pemeliharaan berikutnya.' }
        ],
        gallery: []
      },
      'Bioflok': {
        theme: 'fish', title: 'Bioflok',
        desc: 'Bioflok memanfaatkan komunitas mikroorganisme dalam air untuk membantu pengelolaan limbah dan pemanfaatan nutrisi pada budidaya ikan.',
        tips: [
          { text: 'Pastikan aerasi berjalan dengan baik agar sistem tetap memiliki oksigen yang cukup.' },
          { text: 'Pantau kualitas air dan kondisi flok secara rutin.' },
          { text: 'Sesuaikan kepadatan ikan dan pemberian pakan dengan kapasitas sistem.' }
        ],
        gallery: []
      },
      'Ayam Kampung': {
        theme: 'livestock', title: 'Ayam Kampung',
        desc: 'Ayam kampung dapat dipelihara sebagai bagian dari sistem pangan rumahan untuk menghasilkan telur dan daging.',
        tips: [
          { text: 'Sediakan kandang yang bersih, aman, memiliki ventilasi baik, dan cukup ruang untuk bergerak.' },
          { text: 'Berikan pakan dan air minum yang sesuai serta mudah dijangkau.' },
          { text: 'Bersihkan kandang secara rutin untuk menjaga lingkungan tetap sehat.' }
        ],
        gallery: []
      },
      'Telur Segar': {
        theme: 'livestock', title: 'Telur Segar',
        desc: 'Pemeliharaan ayam petelur yang baik dapat membantu menyediakan telur segar langsung dari lingkungan rumah.',
        tips: [
          { text: 'Pastikan ayam mendapatkan pakan, air minum, dan tempat bertelur yang bersih.' },
          { text: 'Kumpulkan telur secara rutin dan simpan di tempat yang bersih.' },
          { text: 'Jaga kebersihan area kandang dan tempat penyimpanan hasil panen.' }
        ],
        gallery: []
      },
      'Pakan Fermentasi': {
        theme: 'livestock', title: 'Pakan Fermentasi',
        desc: 'Pakan fermentasi dapat digunakan sebagai salah satu pendekatan pengelolaan pakan dalam peternakan rumahan.',
        tips: [
          { text: 'Gunakan bahan pakan yang layak dan bersih sebelum proses pengolahan.' },
          { text: 'Perhatikan proses dan waktu fermentasi agar pakan tidak mengalami kerusakan.' },
          { text: 'Berikan pakan sesuai kebutuhan ternak dan amati respons ayam setelah pemberian.' }
        ],
        gallery: []
      }
    };

    // =============================================================
    // RENDER KARTU PROGRAM
    // =============================================================

    function renderPrograms() {
      const grid   = document.getElementById('progsGrid');
      const footer = document.getElementById('footerList');
      const active = PROGRAMS.filter(p => p.active);

      grid.innerHTML = active.length ? active.map((p, i) => `
        <article class="pcard reveal d${Math.min(i + 1, 6)}" data-id="${p.id}">
          <div class="pcard-img">
            <img src="${p.image}" alt="${p.title}" width="1200" height="900" loading="lazy" decoding="async">
            <span class="ptag">${p.tag}</span>
          </div>
          <div class="pcard-body">
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
            <div class="ptags">
              ${p.tags.map(t => `<button class="ptag-pill tag-click" type="button" data-tag="${t}">${t}</button>`).join('')}
            </div>
            <button class="pcard-cta" type="button" data-open="${p.id}" aria-label="Baca detail ${p.title}">
              Baca detail
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </article>
      `).join('') : '<p class="empty-note">Belum ada program yang ditampilkan.</p>';

      footer.innerHTML = active
        .map(p => `<li><a href="#programs">${p.title}</a></li>`)
        .join('');

      initReveal();
    }


    // =============================================================
    // MODAL : BUKA & TUTUP
    // =============================================================

    const modalWrap = document.getElementById('modalWrap');
    const modalCloseBtn = document.getElementById('modalClose');
    let lastModalFocus = null;

    function renderModalContent(data, isTag = false) {
      const modalBox = document.querySelector('.modal-box');

      modalBox.className = 'modal-box';
      if (isTag && data.theme) modalBox.classList.add('tag-theme', `tag-${data.theme}`);

      document.getElementById('modalImg').src = data.image || data.gallery?.[0] || '';
      document.getElementById('modalImg').alt = data.title || '';
      document.getElementById('modalTitle').textContent = data.title;
      document.getElementById('modalDesc').textContent = data.desc;

      document.getElementById('modalTips').innerHTML = (data.tips || []).map((t, i) => `
        <div class="mtip">
          <div class="mtip-num" aria-hidden="true">0${i + 1}</div>
          <p>${t.text}</p>
        </div>
      `).join('');

      const galSection = document.getElementById('mgallery');
      const galGrid = document.getElementById('mgalGrid');
      const gallery = data.gallery || [];

      if (gallery.length > 0) {
        galSection.style.display = 'block';
        galGrid.innerHTML = gallery
          .map((url, i) => `
            <button class="mgal-item" type="button" aria-label="Perbesar ${data.title}, foto ${i + 1}">
              <img src="${url}" alt="${data.title} foto ${i + 1}" width="800" height="600" decoding="async" data-idx="${i}">
            </button>
          `)
          .join('');
        galGrid._imgs = gallery;
      } else {
        galSection.style.display = 'none';
        galGrid.innerHTML = '';
        galGrid._imgs = [];
      }

      lastModalFocus = document.activeElement;
      modalWrap.classList.add('on');
      document.body.style.overflow = 'hidden';
      setTimeout(() => modalCloseBtn.focus(), 20);
    }

    function openModal(id) {
      const p = PROGRAMS.find(x => x.id === id);
      if (!p) return;
      renderModalContent(p, false);
    }

    function openTagModal(tag) {
      const data = TAG_DETAILS[tag];
      if (!data) return;
      renderModalContent(data, true);
    }

    function closeModal() {
      modalWrap.classList.remove('on');
      document.body.style.overflow = '';
      if (lastModalFocus && document.contains(lastModalFocus)) lastModalFocus.focus();
      lastModalFocus = null;
    }

    // Jaga fokus tetap di dalam dialog selama modal terbuka
    modalWrap.addEventListener('keydown', e => {
      if (!modalWrap.classList.contains('on') || e.key !== 'Tab') return;

      const focusable = modalWrap.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!focusable.length) return;

      const first = focusable[0];
      const last  = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    modalCloseBtn.addEventListener('click', closeModal);

    modalWrap.addEventListener('click', e => {
      if (e.target === modalWrap) closeModal();
    });

    document.addEventListener('click', e => {
      const tag = e.target.closest('.tag-click');
      if (tag) {
        e.stopPropagation();
        openTagModal(tag.dataset.tag);
        return;
      }

      const card = e.target.closest('.pcard');
      if (card) openModal(card.dataset.id);
    });

    document.getElementById('mgalGrid').addEventListener('click', e => {
      const btn = e.target.closest('.mgal-item');
      const img = btn?.querySelector('img');
      if (!img) return;
      const imgs = img.closest('.mgallery-grid')._imgs;
      if (imgs) openLightbox(imgs, parseInt(img.dataset.idx, 10));
    });


    // =============================================================
    // LIGHTBOX : FOTO FULLSCREEN
    // =============================================================

    const lbox = document.getElementById('lbox');
    const lboxCloseBtn = document.getElementById('lboxClose');
    let lImgs  = [];
    let lIdx   = 0;
    let lastLightboxFocus = null;

    function openLightbox(imgs, idx) {
      lImgs = imgs;
      lIdx  = idx;
      updateLightbox();
      lastLightboxFocus = document.activeElement;
      lbox.classList.add('on');
      setTimeout(() => lboxCloseBtn.focus(), 20);
    }

    function closeLightbox() {
      lbox.classList.remove('on');
      if (lastLightboxFocus && document.contains(lastLightboxFocus)) lastLightboxFocus.focus();
      lastLightboxFocus = null;
    }

    function updateLightbox() {
      document.getElementById('lboxImg').src           = lImgs[lIdx];
      document.getElementById('lboxCap').textContent   = `Foto ${lIdx + 1}`;
      document.getElementById('lboxCount').textContent = `${lIdx + 1} / ${lImgs.length}`;
    }

    function moveLightbox(dir) {
      lIdx = (lIdx + dir + lImgs.length) % lImgs.length;
      updateLightbox();
    }

    document.getElementById('lboxClose').addEventListener('click', e => { e.stopPropagation(); closeLightbox(); });
    document.getElementById('lboxPrev').addEventListener('click',  e => { e.stopPropagation(); moveLightbox(-1); });
    document.getElementById('lboxNext').addEventListener('click',  e => { e.stopPropagation(); moveLightbox(1); });

    lbox.addEventListener('click', e => {
      if (e.target === lbox) closeLightbox();
    });

    document.addEventListener('keydown', e => {
      if (lbox.classList.contains('on')) {
        if (e.key === 'Escape')      closeLightbox();
        if (e.key === 'ArrowLeft')   moveLightbox(-1);
        if (e.key === 'ArrowRight')  moveLightbox(1);
        return;
      }
      if (e.key === 'Escape' && modalWrap.classList.contains('on')) closeModal();
    });

    let lTouchX = 0;
    lbox.addEventListener('touchstart', e => { lTouchX = e.changedTouches[0].screenX; }, { passive: true });
    lbox.addEventListener('touchend',   e => {
      const diff = lTouchX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) moveLightbox(diff > 0 ? 1 : -1);
    }, { passive: true });


    // =============================================================
    // HERO SLIDER
    // =============================================================

    const slides     = document.querySelectorAll('.slide');
    const dotsEl     = document.getElementById('heroDots');
    const progressEl = document.getElementById('heroProgress');
    const pauseBtn   = document.getElementById('heroPause');
    let   curSlide   = 0;
    let   slideTimer = null;
    const SLIDE_DELAY = 10000;
    let   autoplay   = true;

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'hero-dot' + (i === 0 ? ' on' : '');
      dot.setAttribute('aria-label', `Buka slide ${i + 1}`);
      if (i === 0) dot.setAttribute('aria-current', 'true');
      dot.addEventListener('click', () => goSlide(i));
      dotsEl.appendChild(dot);
    });

    function updatePauseBtn() {
      pauseBtn.textContent = autoplay ? 'Jeda' : 'Main';
      pauseBtn.setAttribute('aria-label', autoplay ? 'Jeda tayangan slide' : 'Lanjutkan tayangan slide');
    }

    function startSlideTimer() {
      clearTimeout(slideTimer);
      if (!autoplay) return;
      slideTimer = setTimeout(() => goSlide(curSlide + 1), SLIDE_DELAY);
    }

    function goSlide(idx) {
      slides[curSlide].classList.remove('active');
      dotsEl.children[curSlide].classList.remove('on');
      dotsEl.children[curSlide].removeAttribute('aria-current');

      curSlide = (idx + slides.length) % slides.length;
      slides[curSlide].classList.add('active');
      dotsEl.children[curSlide].classList.add('on');
      dotsEl.children[curSlide].setAttribute('aria-current', 'true');

      progressEl.classList.remove('run', 'paused');
      void progressEl.offsetWidth;
      progressEl.style.width = '0%';
      progressEl.classList.add('run');
      if (!autoplay) progressEl.classList.add('paused');

      startSlideTimer();
    }

    pauseBtn.addEventListener('click', () => {
      autoplay = !autoplay;
      updatePauseBtn();

      if (autoplay) {
        goSlide(curSlide);
      } else {
        clearTimeout(slideTimer);
        progressEl.classList.add('paused');
      }
    });

    document.getElementById('heroPrev').addEventListener('click', () => goSlide(curSlide - 1));
    document.getElementById('heroNext').addEventListener('click', () => goSlide(curSlide + 1));

    let heroTouchX = 0;
    document.querySelector('.hero').addEventListener('touchstart', e => {
      heroTouchX = e.changedTouches[0].screenX;
    }, { passive: true });

    document.querySelector('.hero').addEventListener('touchend', e => {
      const diff = heroTouchX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) goSlide(curSlide + (diff > 0 ? 1 : -1));
    }, { passive: true });

    updatePauseBtn();
    goSlide(0);


    // =============================================================
    // NAVBAR : hero-mode & efek scroll
    // =============================================================

    const nav     = document.getElementById('mainNav');
    const heroSec = document.getElementById('hero');

    function updateNavbar() {
      const hasScrolled = window.scrollY > 40;
      const heroPast    = heroSec.getBoundingClientRect().bottom <= 0;

      nav.classList.toggle('solid',     hasScrolled || heroPast);
      nav.classList.toggle('hero-mode', !hasScrolled && !heroPast);
    }

    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();


    // =============================================================
    // MENU MOBILE
    // =============================================================

    const burger  = document.getElementById('burger');
    const mobMenu = document.getElementById('mobMenu');

    function setMenu(open) {
      mobMenu.classList.toggle('open', open);
      mobMenu.setAttribute('aria-hidden', String(!open));
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
      document.body.classList.toggle('menu-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) mobMenu.querySelector('a').focus();
    }

    burger.addEventListener('click', () => setMenu(!mobMenu.classList.contains('open')));

    mobMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mobMenu.classList.contains('open')) {
        setMenu(false);
        burger.focus();
      }
    });


    // =============================================================
    // SCROLL REVEAL : elemen muncul saat di-scroll
    // =============================================================

    let revealObserver = null;

    function initReveal() {
      revealObserver ??= new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: .1, rootMargin: '0px 0px -40px 0px' }
      );

      document.querySelectorAll('.reveal:not(.in)').forEach(el => revealObserver.observe(el));
    }


    // =============================================================
    // TOMBOL SCROLL KE ATAS
    // =============================================================

    const scrollTopBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });

    scrollTopBtn.addEventListener('click', () => {
      smoothScrollTo(0, 800);
    });


    // =============================================================
    // FORMULIR KONTAK
    // =============================================================

    const cForm  = document.getElementById('cForm');
    const formOk = document.getElementById('formOk');
    const sendBtn = document.getElementById('sendBtn');
    const formError = document.getElementById('formError');

    const EMAILJS_PUBLIC_KEY  = 'N_OTf8XTONsbLkPW2';
    const EMAILJS_SERVICE_ID  = 'service_5447hig';
    const EMAILJS_TEMPLATE_ID = 'template_wefwizj';

    function showFormError(message) {
      formError.textContent = message;
      formError.hidden = false;
    }

    function clearFormError() {
      formError.hidden = true;
      formError.textContent = '';
    }

    cForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearFormError();

      if (!EMAILJS_PUBLIC_KEY || !EMAILJS_TEMPLATE_ID) {
        showFormError('Konfigurasi EmailJS belum lengkap. Isi Public Key dan Template ID terlebih dahulu.');
        return;
      }

      const originalButton = sendBtn.innerHTML;
      sendBtn.innerHTML = '<span>Mengirim...</span>';
      sendBtn.disabled = true;

      try {
        await emailjs.sendForm(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          cForm,
          { publicKey: EMAILJS_PUBLIC_KEY }
        );

        cForm.style.display = 'none';
        formOk.classList.add('show');
      } catch (error) {
        console.error('EmailJS error:', error);
        showFormError('Pesan belum terkirim. Periksa koneksi internet lalu coba lagi.');
      } finally {
        sendBtn.innerHTML = originalButton;
        sendBtn.disabled = false;
      }
    });

    document.getElementById('resetBtn').addEventListener('click', () => {
      cForm.reset();
      clearFormError();
      cForm.style.display = 'block';
      formOk.classList.remove('show');
    });


    // =============================================================
    // SMOOTH SCROLL (requestAnimationFrame easeInOutCubic)
    // =============================================================

    let scrollAnimId = null;

    function cancelScrollAnim() {
      if (scrollAnimId !== null) {
        cancelAnimationFrame(scrollAnimId);
        scrollAnimId = null;
      }
    }

    ['wheel', 'touchstart', 'keydown'].forEach(evt => {
      window.addEventListener(evt, cancelScrollAnim, { passive: true });
    });

    function smoothScrollTo(targetY, duration = 850) {
      cancelScrollAnim();

      const startY = window.pageYOffset;
      const maxY   = document.documentElement.scrollHeight - window.innerHeight;
      const endY   = Math.max(0, Math.min(targetY, maxY));
      const diff   = endY - startY;

      if (Math.abs(diff) < 2) return;

      const startTime = performance.now();

      function step(now) {
        const elapsed  = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        window.scrollTo(0, startY + diff * eased);

        if (progress < 1) {
          scrollAnimId = requestAnimationFrame(step);
        } else {
          scrollAnimId = null;
        }
      }

      scrollAnimId = requestAnimationFrame(step);
    }

    document.addEventListener('click', e => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const href = link.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 72;
        const destY  = target.getBoundingClientRect().top + window.pageYOffset - offset;
        smoothScrollTo(destY, 850);
      }
    });


    // =============================================================
    // INIT
    // =============================================================

    document.addEventListener('DOMContentLoaded', () => {
      renderPrograms();
      initReveal();
    });
