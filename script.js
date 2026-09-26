
    // =============================================================
    // ╔═══════════════════════════════════════════════════════════╗
    // ║             DATA PROGRAM — EDIT DI SINI                  ║
    // ╠═══════════════════════════════════════════════════════════╣
    // ║  TAMBAH  : salin satu blok { ... }, tempel sebelum ];    ║
    // ║  HAPUS   : hapus seluruh blok { ... } yang dimaksud      ║
    // ║  NONAKTIF: ubah  active: true  →  active: false          ║
    // ║  URUTAN  : pindahkan posisi blok untuk ubah urutan       ║
    // ╚═══════════════════════════════════════════════════════════╝
    // =============================================================

    const PROGRAMS = [

      // ── AQUAPONIK ─────────────────────────────────────────────
      {
        id:     'aquaponik',
        title:  'Ketahanan Pangan',
        icon:   '🐠',
        tag:    'Pangan Keluarga',
        active: true,
        image:  'WhatsApp Image 2026-05-25 at 19.15.19.jpeg',
        tags:   ['Hemat Air', 'Tanpa Pestisida', 'Panen Ganda'],
        desc:   'Aquaponik adalah jantung dari sistem Dins Project. Ikan dan tanaman hidup berdampingan secara simbiosis — menghasilkan ekosistem kecil yang mandiri dan produktif.',
        tips: [
          { icon: '🐟', text: 'Mulai dengan ikan nila atau lele — mudah dipelihara dan toleran terhadap fluktuasi kualitas air.' },
          { icon: '🥬', text: 'Sayuran berdaun (kangkung, bayam, selada) tumbuh sangat baik berkat nitrogen dari ikan.' },
          { icon: '💧', text: 'Jaga pH air antara 6.8–7.2 untuk keseimbangan optimal antara ikan dan tanaman.' },
        ],
        gallery: [
          'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80',
          'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80',
          'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&q=80',
        ],
      },

      // ── BUDIDAYA IKAN ──────────────────────────────────────────
      {
        id:     'ikan',
        title:  'Budidaya Ikan',
        icon:   '🐟',
        tag:    'Protein Keluarga',
        active: true,
        image:  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80',
        tags:   ['Lele Sangkuriang', 'Nila Merah', 'Bioflok'],
        desc:   'Kolam terpal atau kolam beton mini untuk membesarkan ikan konsumsi. Sumber protein segar langsung dari halaman belakang rumah.',
        tips: [
          { icon: '🪣', text: 'Kolam terpal bulat 3×2×1 m sudah cukup untuk 500 ekor lele konsumsi per siklus.' },
          { icon: '🪱', text: 'Integrasikan dengan maggot BSF untuk menggantikan 30–50% pakan komersial.' },
          { icon: '📊', text: 'Catat kepadatan tebar, pertumbuhan, dan konversi pakan untuk optimasi tiap siklus.' },
        ],
        gallery: [
          'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
          'https://images.unsplash.com/photo-1498654200943-1088dd4438ae?w=800&q=80',
          'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
        ],
      },

      // ── PETERNAKAN AYAM ────────────────────────────────────────
      {
        id:     'ayam',
        title:  'Pendidikan lingkungan',
        icon:   '🐔',
        tag:    'Edukasi lingkungan ',
        active: true,
        image:  'WhatsApp Image 2026-05-26 at 19.31.34.jpeg',
        tags:   ['Ayam Kampung', 'Telur Segar', 'Pakan Fermentasi'],
        desc:   'Ternak ayam kampung dan petelur organik untuk menghasilkan telur segar setiap hari dan daging berkualitas tanpa bahan berbahaya.',
        tips: [
          { icon: '🏠', text: 'Kandang ventilasi baik sangat penting — hindari lokasi pengap untuk mencegah penyakit.' },
          { icon: '🌿', text: 'Suplemen jahe dan kunyit dalam pakan meningkatkan imunitas alami ayam.' },
          { icon: '🪱', text: 'BSF maggot segar adalah pakan premium — tinggi protein dan sangat disukai ayam.' },
        ],
        gallery: [
          'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&q=80',
          'https://images.unsplash.com/photo-1612170153139-6f881ff067e0?w=800&q=80',
          'https://images.unsplash.com/photo-1569697500103-e391176c643e?w=800&q=80',
        ],
      },

      // ── CONTOH MENAMBAH SECTION BARU ──────────────────────────
      // Hapus /* dan */ untuk mengaktifkan contoh ini,
      // atau salin format di bawah untuk section baru kamu:
      /*
      {
        id:     'kompos',           // ID unik, huruf kecil
        title:  'Kompos Organik',
        icon:   '♻️',
        tag:    'Daur Ulang',
        active: true,               // false = disembunyikan
        image:  'URL_FOTO_KARTU',
        tags:   ['Tag 1', 'Tag 2'],
        desc:   'Deskripsi singkat yang tampil di kartu.',
        tips: [
          { icon: '⚖️', text: 'Tip pertama di sini.' },
          { icon: '💧', text: 'Tip kedua di sini.' },
        ],
        gallery: [
          'URL_FOTO_1',
          'URL_FOTO_2',
          'URL_FOTO_3',
        ],
      },
      */

    ]; // ← Jangan hapus baris ini


    // =============================================================
    // DATA DETAIL TAG / PILL
    // Menggunakan MODAL YANG SAMA dengan detail program.
    // =============================================================

    const TAG_DETAILS = {
      'Hemat Air': {
        icon: '💧',
        theme: 'water',
        title: 'Hemat Air',
        desc: 'Sistem aquaponik menggunakan sirkulasi air tertutup sehingga air dapat digunakan kembali antara kolam ikan dan tanaman.',
        tips: [
          { icon: '🔄', text: 'Air dari kolam ikan dialirkan ke area tanaman untuk dimanfaatkan kembali dalam satu siklus.' },
          { icon: '💧', text: 'Periksa ketinggian air secara rutin dan tambahkan air hanya saat terjadi penguapan atau kehilangan air.' },
          { icon: '🌱', text: 'Gunakan media tanam dan saluran yang tidak mudah bocor agar sirkulasi tetap efisien.' }
        ],
        gallery: [
          'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80',
          'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80'
        ]
      },
      'Tanpa Pestisida': {
        icon: '🌿',
        theme: 'organic',
        title: 'Tanpa Pestisida',
        desc: 'Budidaya diarahkan pada pengelolaan tanaman yang sehat dengan meminimalkan penggunaan bahan kimia sintetis.',
        tips: [
          { icon: '🐞', text: 'Pantau tanaman secara berkala agar gangguan hama dapat diketahui sejak awal.' },
          { icon: '🌱', text: 'Jaga kebersihan area tanam dan pilih tanaman yang sesuai dengan kondisi lingkungan rumah.' },
          { icon: '🪴', text: 'Gunakan pendekatan perawatan alami dan mekanis terlebih dahulu sebelum mempertimbangkan perlakuan lain.' }
        ],
        gallery: [
          'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=800&q=80',
          'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80'
        ]
      },
      'Panen Ganda': {
        icon: '🌾',
        theme: 'harvest',
        title: 'Panen Ganda',
        desc: 'Satu sistem dapat menghasilkan lebih dari satu jenis hasil, misalnya ikan dan sayuran dalam aquaponik.',
        tips: [
          { icon: '🐟', text: 'Ikan menjadi salah satu hasil utama dari kolam dalam sistem aquaponik.' },
          { icon: '🥬', text: 'Tanaman memanfaatkan nutrisi dari air sehingga sayuran dapat dipanen dari sistem yang sama.' },
          { icon: '♻️', text: 'Integrasi ikan dan tanaman membantu memanfaatkan sumber daya secara lebih optimal.' }
        ],
        gallery: [
          'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&q=80',
          'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80'
        ]
      },
      'Lele Sangkuriang': {
        icon: '🐟', theme: 'fish', title: 'Lele Sangkuriang',
        desc: 'Lele Sangkuriang merupakan salah satu pilihan ikan konsumsi yang dapat dibudidayakan di kolam rumah dengan pengelolaan yang baik.',
        tips: [
          { icon: '🪣', text: 'Gunakan kolam yang sesuai dengan jumlah ikan dan pastikan sirkulasi serta kualitas air terjaga.' },
          { icon: '🍽️', text: 'Berikan pakan secara teratur dan sesuaikan jumlahnya dengan kondisi serta pertumbuhan ikan.' },
          { icon: '📊', text: 'Catat pertumbuhan dan jumlah pakan untuk mengevaluasi hasil setiap siklus.' }
        ],
        gallery: []
      },
      'Nila Merah': {
        icon: '🐠', theme: 'fish', title: 'Nila Merah',
        desc: 'Nila merah dapat menjadi pilihan ikan konsumsi untuk kolam rumahan dengan pemantauan kualitas air dan pakan yang teratur.',
        tips: [
          { icon: '💧', text: 'Jaga kualitas air dan hindari perubahan kondisi air secara mendadak.' },
          { icon: '🍽️', text: 'Atur pemberian pakan berdasarkan ukuran dan jumlah ikan.' },
          { icon: '📈', text: 'Pantau pertumbuhan ikan secara berkala untuk menentukan waktu pemeliharaan berikutnya.' }
        ],
        gallery: []
      },
      'Bioflok': {
        icon: '🫧', theme: 'fish', title: 'Bioflok',
        desc: 'Bioflok memanfaatkan komunitas mikroorganisme dalam air untuk membantu pengelolaan limbah dan pemanfaatan nutrisi pada budidaya ikan.',
        tips: [
          { icon: '🫧', text: 'Pastikan aerasi berjalan dengan baik agar sistem tetap memiliki oksigen yang cukup.' },
          { icon: '💧', text: 'Pantau kualitas air dan kondisi flok secara rutin.' },
          { icon: '🐟', text: 'Sesuaikan kepadatan ikan dan pemberian pakan dengan kapasitas sistem.' }
        ],
        gallery: []
      },
      'Ayam Kampung': {
        icon: '🐔', theme: 'livestock', title: 'Ayam Kampung',
        desc: 'Ayam kampung dapat dipelihara sebagai bagian dari sistem pangan rumahan untuk menghasilkan telur dan daging.',
        tips: [
          { icon: '🏠', text: 'Sediakan kandang yang bersih, aman, memiliki ventilasi baik, dan cukup ruang untuk bergerak.' },
          { icon: '🌾', text: 'Berikan pakan dan air minum yang sesuai serta mudah dijangkau.' },
          { icon: '🧹', text: 'Bersihkan kandang secara rutin untuk menjaga lingkungan tetap sehat.' }
        ],
        gallery: []
      },
      'Telur Segar': {
        icon: '🥚', theme: 'livestock', title: 'Telur Segar',
        desc: 'Pemeliharaan ayam petelur yang baik dapat membantu menyediakan telur segar langsung dari lingkungan rumah.',
        tips: [
          { icon: '🐔', text: 'Pastikan ayam mendapatkan pakan, air minum, dan tempat bertelur yang bersih.' },
          { icon: '🥚', text: 'Kumpulkan telur secara rutin dan simpan di tempat yang bersih.' },
          { icon: '🧼', text: 'Jaga kebersihan area kandang dan tempat penyimpanan hasil panen.' }
        ],
        gallery: []
      },
      'Pakan Fermentasi': {
        icon: '🌾', theme: 'livestock', title: 'Pakan Fermentasi',
        desc: 'Pakan fermentasi dapat digunakan sebagai salah satu pendekatan pengelolaan pakan dalam peternakan rumahan.',
        tips: [
          { icon: '🥣', text: 'Gunakan bahan pakan yang layak dan bersih sebelum proses pengolahan.' },
          { icon: '⏱️', text: 'Perhatikan proses dan waktu fermentasi agar pakan tidak mengalami kerusakan.' },
          { icon: '🐔', text: 'Berikan pakan sesuai kebutuhan ternak dan amati respons ayam setelah pemberian.' }
        ],
        gallery: []
      }
    };

    // =============================================================
    // RENDER KARTU PROGRAM
    // Membaca array PROGRAMS dan menampilkan kartu di halaman.
    // =============================================================

    function renderPrograms() {
      const grid   = document.getElementById('progsGrid');
      const footer = document.getElementById('footerList');
      const active = PROGRAMS.filter(p => p.active);

      // Render kartu di section Program
      grid.innerHTML = active.map((p, i) => `
        <div class="pcard reveal d${Math.min(i + 1, 6)}" data-id="${p.id}">
          <div class="pcard-img">
            <img src="${p.image}" alt="${p.title}" loading="lazy">
            <span class="ptag">${p.icon} ${p.tag}</span>
          </div>
          <div class="pcard-body">
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
            <div class="ptags">
              ${p.tags.map(t => `<span class="ptag-pill tag-click" data-tag="${t}" role="button" tabindex="0">${t}</span>`).join('')}
            </div>
            <div class="pcard-cta">
              Pelajari lebih lanjut
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </div>
      `).join('');

      // Render daftar program di footer
      footer.innerHTML = active
        .map(p => `<li><a href="#programs">${p.icon} ${p.title}</a></li>`)
        .join('');

      initReveal();
    }


    // =============================================================
    // MODAL — BUKA & TUTUP
    // =============================================================

    const modalWrap = document.getElementById('modalWrap');

    function renderModalContent(data, isTag = false) {
      const modalBox = document.querySelector('.modal-box');

      // Reset tema modal lama, lalu pasang tema baru jika berasal dari tag.
      modalBox.className = 'modal-box';
      if (isTag && data.theme) modalBox.classList.add('tag-theme', `tag-${data.theme}`);

      document.getElementById('modalImg').src = data.image || data.gallery?.[0] || '';
      document.getElementById('modalImg').alt = data.title || '';
      document.getElementById('modalTitle').textContent = `${isTag && data.icon ? data.icon + ' ' : ''}${data.title}`;
      document.getElementById('modalDesc').textContent = data.desc;

      document.getElementById('modalTips').innerHTML = (data.tips || []).map(t => `
        <div class="mtip">
          <div class="mtip-icon">${t.icon}</div>
          <p>${t.text}</p>
        </div>
      `).join('');

      const galSection = document.getElementById('mgallery');
      const galGrid = document.getElementById('mgalGrid');
      const gallery = data.gallery || [];

      if (gallery.length > 0) {
        galSection.style.display = 'block';
        galGrid.innerHTML = gallery
          .map((url, i) => `<img src="${url}" alt="${data.title} foto ${i + 1}" loading="lazy" data-idx="${i}">`)
          .join('');
        galGrid._imgs = gallery;
      } else {
        galSection.style.display = 'none';
        galGrid.innerHTML = '';
        galGrid._imgs = [];
      }

      modalWrap.classList.add('on');
      document.body.style.overflow = 'hidden';
    }

    function openModal(id) {
      const p = PROGRAMS.find(x => x.id === id);
      if (!p) return;
      renderModalContent(p, false);
    }

    function openTagModal(tag) {
      const data = TAG_DETAILS[tag];
      if (!data) return;

      // Jika tag berasal dari program, gunakan gambar program tersebut sebagai header.
      const owner = PROGRAMS.find(p => p.tags.includes(tag));
      renderModalContent({ ...data, image: owner?.image || data.gallery?.[0] }, true);
    }

    function closeModal() {
      modalWrap.classList.remove('on');
      document.body.style.overflow = '';
    }

    // Event: tombol tutup modal
    document.getElementById('modalClose').addEventListener('click', closeModal);

    // Event: klik area gelap di luar modal
    modalWrap.addEventListener('click', e => {
      if (e.target === modalWrap) closeModal();
    });

    // Event: klik tag/pill → buka MODAL YANG SAMA dengan tema tag
    document.addEventListener('click', e => {
      const tag = e.target.closest('.tag-click');
      if (tag) {
        e.stopPropagation();
        openTagModal(tag.dataset.tag);
        return;
      }

      // Event: klik kartu program → buka modal utama
      const card = e.target.closest('.pcard');
      if (card) openModal(card.dataset.id);
    });

    // Dukungan keyboard untuk tag/pill yang dibuat sebagai tombol
    document.addEventListener('keydown', e => {
      const tag = e.target.closest?.('.tag-click');
      if (tag && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        e.stopPropagation();
        openTagModal(tag.dataset.tag);
      }
    });

    // Event: klik thumbnail di galeri modal → buka lightbox
    document.getElementById('mgalGrid').addEventListener('click', e => {
      const img = e.target.closest('img');
      if (!img) return;
      const imgs = img.closest('.mgallery-grid')._imgs;
      if (imgs) openLightbox(imgs, parseInt(img.dataset.idx));
    });


    // =============================================================
    // LIGHTBOX — FOTO FULLSCREEN
    // =============================================================

    const lbox = document.getElementById('lbox');
    let lImgs  = [];
    let lIdx   = 0;

    function openLightbox(imgs, idx) {
      lImgs = imgs;
      lIdx  = idx;
      updateLightbox();
      lbox.classList.add('on');
    }

    function closeLightbox() {
      lbox.classList.remove('on');
    }

    function updateLightbox() {
      document.getElementById('lboxImg').src        = lImgs[lIdx];
      document.getElementById('lboxCap').textContent   = `Foto ${lIdx + 1}`;
      document.getElementById('lboxCount').textContent = `${lIdx + 1} / ${lImgs.length}`;
    }

    function moveLightbox(dir) {
      lIdx = (lIdx + dir + lImgs.length) % lImgs.length;
      updateLightbox();
    }

    // Event tombol lightbox
    document.getElementById('lboxClose').addEventListener('click', e => { e.stopPropagation(); closeLightbox(); });
    document.getElementById('lboxPrev').addEventListener('click',  e => { e.stopPropagation(); moveLightbox(-1); });
    document.getElementById('lboxNext').addEventListener('click',  e => { e.stopPropagation(); moveLightbox(1); });

    // Event: klik luar gambar → tutup
    lbox.addEventListener('click', e => {
      if (e.target === lbox) closeLightbox();
    });

    // Navigasi keyboard
    document.addEventListener('keydown', e => {
      if (lbox.classList.contains('on')) {
        if (e.key === 'Escape')      closeLightbox();
        if (e.key === 'ArrowLeft')   moveLightbox(-1);
        if (e.key === 'ArrowRight')  moveLightbox(1);
        return;
      }
      if (e.key === 'Escape' && modalWrap.classList.contains('on')) closeModal();
    });

    // Swipe kiri/kanan di layar sentuh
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
    let   curSlide   = 0;
    let   slideTimer = null;
    const SLIDE_DELAY = 6000; // ms antar perpindahan slide

    // Buat dot indikator sesuai jumlah slide
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'hero-dot' + (i === 0 ? ' on' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => goSlide(i));
      dotsEl.appendChild(dot);
    });

    function goSlide(idx) {
      // Hapus active dari slide & dot sebelumnya
      slides[curSlide].classList.remove('active');
      dotsEl.children[curSlide].classList.remove('on');

      // Set slide baru
      curSlide = (idx + slides.length) % slides.length;
      slides[curSlide].classList.add('active');
      dotsEl.children[curSlide].classList.add('on');

      // Reset & jalankan ulang progress bar
      progressEl.classList.remove('run');
      void progressEl.offsetWidth; // paksa reflow agar animasi restart
      progressEl.style.width = '0%';
      progressEl.classList.add('run');

      // Reset timer auto-play
      clearTimeout(slideTimer);
      slideTimer = setTimeout(() => goSlide(curSlide + 1), SLIDE_DELAY);
    }

    document.getElementById('heroPrev').addEventListener('click', () => goSlide(curSlide - 1));
    document.getElementById('heroNext').addEventListener('click', () => goSlide(curSlide + 1));

    // Swipe hero slider (mobile)
    let heroTouchX = 0;
    document.querySelector('.hero').addEventListener('touchstart', e => {
      heroTouchX = e.changedTouches[0].screenX;
    }, { passive: true });

    document.querySelector('.hero').addEventListener('touchend', e => {
      const diff = heroTouchX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) goSlide(curSlide + (diff > 0 ? 1 : -1));
    }, { passive: true });

    goSlide(0); // mulai dari slide pertama


    // =============================================================
    // NAVBAR — hero-mode & efek scroll
    // =============================================================

    const nav     = document.getElementById('mainNav');
    const heroSec = document.getElementById('hero');

    function updateNavbar() {
      // Aktifkan .solid saat pengguna mulai scroll
      const hasScolled  = window.scrollY > 50;
      // Nonaktifkan hero-mode saat hero tidak lagi terlihat
      const heroPast    = heroSec.getBoundingClientRect().bottom <= 0;

      nav.classList.toggle('solid',     hasScolled || heroPast);
      nav.classList.toggle('hero-mode', !hasScolled && !heroPast);
    }

    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar(); // cek langsung saat halaman dimuat


    // =============================================================
    // MENU MOBILE
    // =============================================================

    const burger  = document.getElementById('burger');
    const mobMenu = document.getElementById('mobMenu');

    burger.addEventListener('click', () => {
      const isOpen = mobMenu.classList.toggle('open');
      burger.classList.toggle('open');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Tutup menu saat link diklik
    mobMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobMenu.classList.remove('open');
        burger.classList.remove('open');
        document.body.style.overflow = '';
      });
    });


    // =============================================================
    // SCROLL REVEAL — elemen muncul saat di-scroll
    // =============================================================

    function initReveal() {
      const observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              observer.unobserve(entry.target); // hanya sekali
            }
          });
        },
        { threshold: .1, rootMargin: '0px 0px -40px 0px' }
      );

      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }


    // =============================================================
    // TOMBOL SCROLL KE ATAS
    // =============================================================

    const scrollTopBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // =============================================================
    // FORMULIR KONTAK
    // =============================================================

    const cForm  = document.getElementById('cForm');
    const formOk = document.getElementById('formOk');

    cForm.addEventListener('submit', e => {
      e.preventDefault();

      const btn    = document.getElementById('sendBtn');
      btn.innerHTML = '<span>Mengirim...</span>';
      btn.disabled  = true;

      // Simulasi pengiriman — ganti dengan logika nyata jika perlu
      setTimeout(() => {
        cForm.style.display = 'none';
        formOk.classList.add('show');
        btn.innerHTML = '<span>Kirim Pesan</span>';
        btn.disabled  = false;
      }, 1400);
    });

    document.getElementById('resetBtn').addEventListener('click', () => {
      cForm.reset();
      cForm.style.display = 'block';
      formOk.classList.remove('show');
    });


    // =============================================================
    // SMOOTH SCROLL untuk semua link anchor (#)
    // =============================================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const offset = 76; // tinggi navbar
          window.scrollTo({
            top: target.getBoundingClientRect().top + window.pageYOffset - offset,
            behavior: 'smooth',
          });
        }
      });
    });


    // =============================================================
    // INIT — jalankan saat halaman selesai dimuat
    // =============================================================

    document.addEventListener('DOMContentLoaded', () => {
      renderPrograms();
      initReveal();
    });
    