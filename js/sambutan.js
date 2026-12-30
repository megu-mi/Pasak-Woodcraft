{
  const toko = window.TOKO || {};
  document.querySelectorAll('[data-toko]').forEach(el => { if (toko[el.dataset.toko]) el.textContent = toko[el.dataset.toko]; });
  if (toko.nama) document.title = 'Selamat datang di ' + toko.nama;

  // Salam menyesuaikan jam pada perangkat pengunjung
  const jam = new Date().getHours();
  const waktu = jam < 4 ? 'malam' : jam < 11 ? 'pagi' : jam < 15 ? 'siang' : jam < 18 ? 'sore' : 'malam';
  document.getElementById('salam').textContent = `Selamat ${waktu}, dan selamat datang.`;

  // Posisi kabel pada foto asli (pecahan dari lebar foto), diukur tepat di titik foto berhenti
  const Y = .6625;
  const KABEL = [
    { x: .1656, w: .0100, warna: '#bcb5ab', terang: '#e4ded5' },
    { x: .4720, w: .0100, warna: '#cd8c3a', terang: '#f4b765', utama: true },
    { x: .6097, w: .0088, warna: '#c8c2b9', terang: '#eae5dd' },
    { x: .8512, w: .0080, warna: '#96a398', terang: '#bccabd' }
  ];
  const svg = document.querySelector('.kabel'), tombol = document.getElementById('masuk'), dinding = document.querySelector('.dinding');

  function gambar() {
    const kotak = document.body.getBoundingClientRect(), t = tombol.getBoundingClientRect();
    const W = kotak.width, H = Math.max(kotak.height, innerHeight);
    const gaya = getComputedStyle(dinding), lebar = parseFloat(gaya.backgroundSize), datar = matchMedia('(min-width:800px) and (orientation:landscape)').matches;
    const S = datar ? lebar / 2.625 : lebar, naik = parseFloat(gaya.backgroundPositionY) || 0;
    const y0 = naik + S * Y, bx = t.left - kotak.left, by = t.top - kotak.top + t.height / 2;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const jalur = KABEL.map((k, i) => {
      const x = k.x * S, tb = Math.max(3.2, k.w * S);
      let d;
      if (k.utama && datar) {
        const dasar = Math.min(H - 26, Math.max(by + 120, y0 + S * .22));
        d = `M${x} ${y0 - 1} C${x - S * .02} ${y0 + (dasar - y0) * .55} ${x + S * .02} ${dasar} ${x + S * .2} ${dasar} S${bx - S * .16} ${by} ${bx - 14} ${by}`;
      } else if (k.utama) {
        const kiri = Math.max(16, bx * .42), r = Math.min(46, S * .07), belok = y0 + r * 1.25;
        d = `M${x} ${y0 - 1} C${x - 3} ${y0 + r * .7} ${x - r * .6} ${belok} ${x - r * 1.6} ${belok} L${kiri + r} ${belok} Q${kiri} ${belok} ${kiri} ${belok + r} L${kiri} ${by - 24} Q${kiri} ${by} ${Math.min(kiri + 22, bx - 8)} ${by} L${bx - 6} ${by}`;
      } else if (datar) {
        const a = [-.012, 0, .02, .03][i] * S;
        d = `M${x} ${y0 - 1} C${x} ${y0 + (H - y0) * .4} ${x + a * 2} ${y0 + (H - y0) * .6} ${x + a} ${H + 20}`;
      } else {
        // pada layar tegak, kabel lain menepi agar teks tetap lapang
        const kanan = i > 0, ujung = kanan ? W + 20 : -20, turun = S * [.04, 0, .045, .03][i];
        d = `M${x} ${y0 - 1} C${x} ${y0 + turun * 1.3} ${x + (kanan ? 1 : -1) * S * .03} ${y0 + turun * 1.4} ${x + (ujung - x) * .5} ${y0 + turun * 1.5} S${ujung - (kanan ? 20 : -20)} ${y0 + turun * .9} ${ujung} ${y0 + turun * .7}`;
      }
      return { ...k, d, tb };
    });
    svg.innerHTML = `<defs><linearGradient id="bayang" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y0 + S * .14}"><stop offset="0" stop-color="#0a1f0e" stop-opacity="0"/><stop offset="1" stop-color="#0a1f0e" stop-opacity=".36"/></linearGradient></defs>` + jalur.sort((a, b) => !!a.utama - !!b.utama).map(k => `
      <path d="${k.d}" stroke="url(#bayang)" stroke-width="${k.tb * 1.25}" transform="translate(${k.tb * 1.1} ${k.tb * 1.1})"/>
      <path d="${k.d}" stroke="${k.warna}" stroke-width="${k.tb}"/>
      <path d="${k.d}" stroke="${k.terang}" stroke-width="${k.tb * .34}" transform="translate(${-k.tb * .16} ${-k.tb * .16})"/>
      ${k.utama ? `<path class="arus" pathLength="1" d="${k.d}" stroke="#fff6df" stroke-width="${k.tb * .8}"/>` : ''}`).join('')
      + `<rect x="${bx - (datar ? 26 : 13)}" y="${by - 8}" width="${datar ? 28 : 15}" height="16" rx="4" fill="#cd8c3a"/><rect x="${bx - (datar ? 26 : 13)}" y="${by - 8}" width="${datar ? 28 : 15}" height="5" rx="2.5" fill="#f4b765"/>`;
  }
  gambar();
  new ResizeObserver(gambar).observe(document.body);
  document.fonts?.ready.then(gambar);
  requestAnimationFrame(() => document.body.classList.add('siap'));
  for (const [e, on] of [['pointerenter', 1], ['focus', 1], ['pointerleave', 0], ['blur', 0]]) tombol.addEventListener(e, () => document.body.classList.toggle('colokan-aktif', !!on));
}
