{
  const TOKO = window.TOKO, PRODUK = window.PRODUK, KAYU = window.KAYU;
  const $ = id => document.getElementById(id), semua = (s, r = document) => [...r.querySelectorAll(s)];
  const aman = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rupiah = n => n == null ? 'Tanyakan harga' : 'Rp' + Number(n).toLocaleString('id-ID');
  const cari = id => PRODUK.find(p => p.id === id);
  const gbr = (n, kecil) => `assets/img/${n}${kecil ? '-k' : ''}.webp`;
  const nomor = String(TOKO.whatsapp || '').replace(/\D/g, '').replace(/^0/, '62');

  /* ---------- Identitas toko ---------- */
  semua('[data-toko]').forEach(el => { if (TOKO[el.dataset.toko]) el.textContent = TOKO[el.dataset.toko]; });
  document.title = `${TOKO.nama}, pasar karya tukang kayu`;
  if (nomor) { semua('[data-label-wa]').forEach(el => { el.textContent = el.dataset.labelWa; }); semua('[data-perlu-wa]').forEach(el => { el.hidden = false; }); }

  const kabar = t => { $('kabar').querySelector('.toast-body').textContent = t; bootstrap.Toast.getOrCreateInstance($('kabar')).show(); };
  const tautanWa = teks => `https://wa.me/${nomor}?text=${encodeURIComponent(teks)}`;
  const kirimWa = teks => { if (!nomor) return salin(teks); const a = Object.assign(document.createElement('a'), { href: tautanWa(teks), target: '_blank', rel: 'noopener' }); document.body.append(a); a.click(); a.remove(); };
  async function salin(teks) {
    try { await navigator.clipboard.writeText(teks); }
    catch {
      const t = document.createElement('textarea'); t.value = teks; t.style.cssText = 'position:fixed;opacity:0';
      (document.querySelector('.offcanvas.show') || document.body).append(t); t.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch {}
      t.remove(); if (!ok) return kabar('Rincian belum dapat disalin pada peramban ini.');
    }
    kabar('Rincian telah disalin. Tempelkan pada percakapan Anda dengan bengkel.');
  }

  /* ---------- Kepala ---------- */
  const kepala = document.querySelector('.kepala'), turun = () => kepala.classList.toggle('turun', scrollY > 24);
  addEventListener('scroll', turun, { passive: true }); turun();
  semua('#menu .nav-link').forEach(a => a.addEventListener('click', () => bootstrap.Collapse.getInstance($('menu'))?.hide()));

  /* ---------- Konsultasi melalui WhatsApp ---------- */
  const tanya = (hal, tutup = 'Pertanyaan saya: ') => tautanWa(`Halo ${TOKO.nama}, ${hal}\n\n${tutup}`);
  const alamatKarya = p => location.protocol.startsWith('http') ? `\nTautan: ${location.origin}${location.pathname}#${p.id}` : '';
  const tanyaKarya = p => tanya(`saya ingin bertanya tentang ${p.nama} (${[p.harga == null ? '' : rupiah(p.harga), p.rincian?.['Ukuran']].filter(Boolean).join(', ')}).${alamatKarya(p)}`);
  // Setiap baris: [judul topik, kalimat pembuka pada WhatsApp]
  const TOPIK = [
    ['Rak charger', 'saya ingin bertanya tentang rak charger kayu.'],
    ['Pilihan kayu dan ukuran khusus', 'saya ingin berkonsultasi tentang pilihan kayu dan ukuran khusus.'],
    ['Ongkos kirim dan lama pengerjaan', 'saya ingin menanyakan ongkos kirim dan lama pengerjaan.'],
    ['Perawatan karya', 'saya ingin bertanya tentang cara merawat karya kayu.'],
    ['Pertanyaan lain', 'saya ingin berkonsultasi tentang produk Anda.']
  ];
  $('topik').innerHTML = TOPIK.map(([j, k]) => `<a class="dropdown-item" href="${aman(tanya(k))}" target="_blank" rel="noopener">${aman(j)}</a>`).join('');
  $('tanya-rawat').href = tanya(TOPIK[3][1]); $('tanya-kaki').href = tanya(TOPIK[4][1]);

  /* ---------- Titik sentuh ---------- */
  $('panggung').insertAdjacentHTML('beforeend', Object.entries(window.TITIK).map(([id, [x, y]], i) => {
    const p = cari(id); return p ? `<button type="button" class="titik${x > 78 ? ' kanan' : ''}" data-buka="${id}" style="left:${x}%;top:${y}%;--n:${i}" aria-label="Lihat ${aman(p.nama)}"><span>${aman(p.nama)}<b>${rupiah(p.harga)}</b></span></button>` : '';
  }).join(''));

  /* ---------- Rak charger ---------- */
  const rak = cari('rak');
  $('harga-rak').textContent = rupiah(rak.harga); $('ukuran-rak').textContent = rak.rincian['Ukuran']; $('tanya-rak').href = tanyaKarya(rak);
  const alt = ['tergantung di dinding krem bersama tiga charger', 'di atas podium hijau', 'dilihat dari dekat', 'dilihat dari atas di permukaan terakota', 'di dinding biru kehijauan bersama empat charger'];
  $('deret-rak').innerHTML = rak.gambar.map((g, i) => `<button type="button" data-buka="rak" data-gambar="${i}" aria-label="Perbesar foto ${i + 1}"><img src="${gbr(g, 1)}" alt="Rak charger ${alt[i] || ''}" width="560" height="560" loading="lazy"></button>`).join('');
  const video = $('video-rak');
  $('putar').addEventListener('click', () => { video.controls = true; video.play().catch(() => {}); });
  video.addEventListener('play', () => { $('putar').hidden = true; });
  video.addEventListener('ended', () => { video.controls = false; $('putar').hidden = false; video.load(); });

  /* ---------- Etalase ---------- */
  const saring = { kategori: '', kata: '', urut: '' };
  $('kategori').innerHTML = ['', ...window.KATEGORI].map(k => `<button type="button" data-kategori="${aman(k)}" aria-pressed="${!k}">${aman(k || 'Semua karya')}</button>`).join('');
  function tampil() {
    const kata = saring.kata.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let d = PRODUK.filter(p => (!saring.kategori || p.kategori === saring.kategori) && kata.every(k => `${p.nama} ${p.kayu} ${p.kategori} ${p.ringkas}`.toLowerCase().includes(k)));
    const h = p => p.harga ?? Infinity;
    if (saring.urut === 'murah') d.sort((a, b) => h(a) - h(b));
    if (saring.urut === 'mahal') d.sort((a, b) => (b.harga ?? -1) - (a.harga ?? -1));
    if (saring.urut === 'nama') d.sort((a, b) => a.nama.localeCompare(b.nama, 'id'));
    $('petak').innerHTML = d.map(p => {
      const lebar = p.unggulan && p.sampulLebar;
      const g = lebar ? `<img src="assets/img/${p.sampulLebar}.webp" alt="${aman(p.nama)}" loading="lazy">`
        : `<img src="${gbr(p.gambar[0], 1)}" srcset="${gbr(p.gambar[0], 1)} 560w, ${gbr(p.gambar[0])} 1000w" sizes="(max-width:767px) 50vw,(max-width:991px) 33vw,300px" alt="${aman(p.nama)}" loading="lazy">${p.gambar[1] ? `<img src="${gbr(p.gambar[1], 1)}" alt="" loading="lazy">` : ''}`;
      return `<article class="karya${lebar ? ' lebar' : ''}"><button type="button" class="bingkai" data-buka="${p.id}" tabindex="-1" aria-hidden="true">${g}</button>
        <h3><button type="button" data-buka="${p.id}">${aman(p.nama)}</button></h3><p class="redup">${aman(lebar ? `${p.kayu}. ${p.ringkas}` : p.kayu)}</p>
        <div class="bawah"><strong>${rupiah(p.harga)}</strong><button type="button" class="tambah" data-tambah="${p.id}" aria-label="Masukkan ${aman(p.nama)} ke keranjang"><svg fill="currentColor" aria-hidden="true"><use href="#i-tambah"/></svg></button></div></article>`;
    }).join('');
    $('kosong').hidden = d.length > 0;
  }
  $('kategori').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    saring.kategori = b.dataset.kategori; semua('button', $('kategori')).forEach(x => x.setAttribute('aria-pressed', x === b)); tampil();
  });
  $('cari').addEventListener('input', e => { saring.kata = e.target.value; tampil(); });
  $('urut').addEventListener('change', e => { saring.urut = e.target.value; tampil(); });
  tampil();

  /* ---------- Rincian karya ---------- */
  const jendela = new bootstrap.Modal($('rincian')); let kini = null, jumlah = 1;
  const pilihGambar = i => {
    $('r-gambar').src = gbr(kini.gambar[i]); $('r-gambar').alt = `${kini.nama}, gambar ${i + 1}`;
    semua('button', $('r-keping')).forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  };
  const aturJumlah = n => { jumlah = Math.min(99, Math.max(1, n)); $('r-jumlah').textContent = jumlah; };
  function buka(id, i = 0) {
    kini = cari(id); if (!kini) return;
    $('r-kategori').textContent = kini.kategori; $('r-nama').textContent = kini.nama; $('r-harga').textContent = rupiah(kini.harga); $('r-uraian').textContent = kini.uraian; $('r-tanya').href = tanyaKarya(kini);
    $('r-rincian').innerHTML = Object.entries({ 'Kayu': kini.kayu, ...kini.rincian }).map(([k, v]) => `<dt>${aman(k)}</dt><dd>${aman(v)}</dd>`).join('');
    $('r-keping').innerHTML = kini.gambar.map((g, n) => `<button type="button" data-n="${n}" aria-label="Gambar ${n + 1}"><img src="${gbr(g, 1)}" alt=""></button>`).join('');
    pilihGambar(+i); aturJumlah(1); jendela.show(); history.replaceState(null, '', '#' + id);
  }
  $('r-keping').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pilihGambar(+b.dataset.n); });
  $('r-min').addEventListener('click', () => aturJumlah(jumlah - 1)); $('r-plus').addEventListener('click', () => aturJumlah(jumlah + 1));
  $('r-tambah').addEventListener('click', () => { tambah(kini.id, jumlah); jendela.hide(); });
  $('rincian').addEventListener('hidden.bs.modal', () => history.replaceState(null, '', location.pathname + location.search));

  /* ---------- Keranjang ---------- */
  const KUNCI = 'keranjang-karya-kayu'; let isi = {};
  try { isi = JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch {}
  for (const id in isi) if (!cari(id) || !(isi[id] > 0)) delete isi[id];
  const total = () => Object.entries(isi).reduce((t, [id, n]) => t + (cari(id).harga || 0) * n, 0);
  function langkah(n) {
    const kirim = n === 2;
    $('isi-keranjang').hidden = kirim; $('form-kirim').hidden = !kirim; $('lanjut').hidden = kirim; $('aksi-kirim').hidden = !kirim;
    $('judul-keranjang').textContent = kirim ? 'Data pengiriman' : 'Keranjang'; $('badan-keranjang').scrollTop = 0;
  }
  function simpan() {
    try { localStorage.setItem(KUNCI, JSON.stringify(isi)); } catch {}
    const n = Object.values(isi).reduce((a, b) => a + b, 0), j = document.querySelector('[data-jumlah]');
    j.textContent = n; j.hidden = !n; j.classList.remove('denyut'); void j.offsetWidth; if (n) j.classList.add('denyut');
    $('isi-keranjang').innerHTML = n ? Object.entries(isi).map(([id, q]) => { const p = cari(id); return `<div class="baris"><img src="${gbr(p.gambar[0], 1)}" alt=""><h3>${aman(p.nama)}</h3><button type="button" class="hapus" data-atur="${id}" data-ke="0" aria-label="Hapus ${aman(p.nama)}"><svg fill="currentColor" aria-hidden="true"><use href="#i-hapus"/></svg></button><div class="hitung"><button type="button" data-atur="${id}" data-ke="${q - 1}" aria-label="Kurangi"><svg fill="currentColor"><use href="#i-kurang"/></svg></button><output>${q}</output><button type="button" data-atur="${id}" data-ke="${q + 1}" aria-label="Tambah"><svg fill="currentColor"><use href="#i-tambah"/></svg></button></div><strong>${p.harga == null ? 'Tanyakan' : rupiah(p.harga * q)}</strong></div>`; }).join('')
      : '<div class="hampa"><p class="mb-0">Keranjang Anda masih kosong. Pilih satu karya di etalase untuk memulai.</p><button type="button" class="btn btn-tinta" data-bs-dismiss="offcanvas">Kembali ke etalase</button></div>';
    $('kaki-keranjang').hidden = !n; if (!n) langkah(1); $('total').textContent = rupiah(total());
  }
  function tambah(id, n = 1) { isi[id] = Math.min(99, (isi[id] || 0) + n); simpan(); kabar(`${cari(id).nama} telah masuk ke keranjang.`); }
  /* ---------- Data pengiriman ---------- */
  const KIRIM = 'data-pengiriman', isian = semua('#form-kirim .form-control'), nilai = id => $(id).value.trim().replace(/\s+/g, ' ');
  const hpLokal = () => $('p-hp').value.replace(/\D/g, '').replace(/^(0062|62)0?/, '0');
  const sah = el => el.id === 'p-hp' ? /^08\d{8,11}$/.test(hpLokal()) : el.id === 'p-pos' ? /^(\d{5})?$/.test(nilai('p-pos')) : !el.required || !!el.value.trim();
  const tandai = el => { const ok = sah(el); el.classList.toggle('is-invalid', !ok); el.setAttribute('aria-invalid', !ok); return ok; };
  // Isian bertahan selama tab terbuka, lalu terhapus dari perangkat ketika tab ditutup.
  try { const d = JSON.parse(sessionStorage.getItem(KIRIM)) || {}; isian.forEach(el => { el.value = d[el.name] || ''; }); } catch {}
  $('form-kirim').addEventListener('input', e => {
    if (e.target.classList.contains('is-invalid')) tandai(e.target);
    try { sessionStorage.setItem(KIRIM, JSON.stringify(Object.fromEntries(isian.map(el => [el.name, el.value])))); } catch {}
  });
  function teksPesanan() {
    const b = Object.entries(isi).map(([id, n], i) => { const p = cari(id); return `${i + 1}. ${p.nama} × ${n}: ${p.harga == null ? 'mohon informasi harga' : rupiah(p.harga * n)}`; });
    const pos = nilai('p-pos'), patokan = nilai('p-patokan');
    return [`Halo ${TOKO.nama}, saya ingin memesan:`, '', ...b, '', `Jumlah sementara: ${rupiah(total())}`, '', 'Data pengiriman', `Nama penerima: ${nilai('p-nama')}`, `Nomor HP: ${hpLokal()}`, `Alamat: ${$('p-alamat').value.trim().replace(/[ ,]*\n+\s*/g, ', ')}`,
      `Kelurahan/desa: ${nilai('p-kelurahan')}`, `Kecamatan: ${nilai('p-kecamatan')}`, `Kota/kabupaten: ${nilai('p-kota')}`, `Provinsi: ${nilai('p-provinsi')}`, ...(pos ? [`Kode pos: ${pos}`] : []), ...(patokan ? [`Patokan: ${patokan}`] : []),
      '', 'Mohon konfirmasi ketersediaan dan ongkos kirimnya. Terima kasih.'].join('\n');
  }
  $('lanjut').addEventListener('click', () => { langkah(2); (isian.find(el => el.required && !el.value.trim()) || isian[0]).focus(); });
  $('kembali').addEventListener('click', () => { langkah(1); $('lanjut').focus(); });
  $('form-kirim').addEventListener('submit', e => {
    e.preventDefault();
    const salah = isian.filter(el => !tandai(el)); if (salah.length) return salah[0].focus();
    kirimWa(teksPesanan());
  });
  $('keranjang').addEventListener('hidden.bs.offcanvas', () => langkah(1));

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-buka],[data-tambah],[data-atur]'); if (!b) return;
    if (b.dataset.tambah) tambah(b.dataset.tambah);
    else if (b.dataset.atur) { const n = +b.dataset.ke; if (n > 0) isi[b.dataset.atur] = Math.min(99, n); else delete isi[b.dataset.atur]; simpan(); }
    else buka(b.dataset.buka, b.dataset.gambar || 0);
  });
  $('keranjang').addEventListener('show.bs.offcanvas', () => bootstrap.Toast.getInstance($('kabar'))?.hide());
  simpan();

  /* ---------- Pesanan khusus ---------- */
  $('papan').innerHTML = KAYU.map((k, i) => `<label><input type="radio" name="kayu" value="${aman(k.nama)}" ${i ? '' : 'checked'}><img src="assets/img/kayu-${k.id}.webp" alt="" loading="lazy" width="600" height="300"><span><b>${aman(k.nama)}</b>${aman(k.sifat)}</span></label>`).join('');
  $('form-khusus').addEventListener('submit', e => {
    e.preventDefault();
    const jenis = $('k-jenis'), kosong = !jenis.value.trim(); jenis.classList.toggle('is-invalid', kosong); if (kosong) return jenis.focus();
    const u = ['k-p', 'k-l', 'k-t'].map(i => $(i).value.trim()), cat = $('k-catatan').value.trim();
    const teks = [`Halo ${TOKO.nama}, saya ingin mengajukan pesanan khusus.`, '', `Karya: ${jenis.value.trim()}`, `Kayu: ${document.querySelector('[name=kayu]:checked').value}`, ...(u.some(Boolean) ? [`Ukuran (p × l × t): ${u.map(x => x || '–').join(' × ')} cm`] : []), ...(cat ? [`Catatan: ${cat}`] : [])].join('\n');
    kirimWa(teks);
  });
  $('k-jenis').addEventListener('input', () => $('k-jenis').classList.remove('is-invalid'));

  /* ---------- Tautan langsung ke satu karya, misalnya market.html#talenan ---------- */
  const awal = decodeURIComponent(location.hash.slice(1)); if (cari(awal)) buka(awal);
}
