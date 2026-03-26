const express = require('express');
const fetch   = require('node-fetch');
const cors    = require('cors');
const path    = require('path');

const app  = express();
const PORT = 3000;

app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Kota Jawa Timur dengan koordinat (Open-Meteo pakai lat/lon)
const KOTA_JATIM = [
  { nama: 'Surabaya',       lat: -7.2575,  lon: 112.7521 },
  { nama: 'Malang',         lat: -7.9797,  lon: 112.6304 },
  { nama: 'Kediri',         lat: -7.8166,  lon: 112.0114 },
  { nama: 'Madiun',         lat: -7.6298,  lon: 111.5239 },
  { nama: 'Jember',         lat: -8.1845,  lon: 113.6679 },
  { nama: 'Banyuwangi',     lat: -8.2192,  lon: 114.3691 },
  { nama: 'Sidoarjo',       lat: -7.4458,  lon: 112.7183 },
  { nama: 'Mojokerto',      lat: -7.4704,  lon: 112.4338 },
  { nama: 'Pasuruan',       lat: -7.6447,  lon: 112.9075 },
  { nama: 'Probolinggo',    lat: -7.7543,  lon: 113.2159 },
  { nama: 'Tulungagung',    lat: -8.0657,  lon: 111.9020 },
  { nama: 'Blitar',         lat: -8.0953,  lon: 112.1608 },
];

// Fetch cuaca satu kota dari Open-Meteo
async function fetchCuacaKota(kota) {
  const url = `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${kota.lat}&longitude=${kota.lon}` +
    `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m` +
    `&wind_speed_unit=kmh&timezone=Asia%2FJakarta`;
  const r = await fetch(url, { timeout: 8000 });
  if (!r.ok) throw new Error(`Open-Meteo ${r.status}`);
  const data = await r.json();
  return {
    ...kota,
    suhu:       data.current.temperature_2m,
    kelembaban: data.current.relative_humidity_2m,
    angin:      data.current.wind_speed_10m,
    arah_angin: data.current.wind_direction_10m,
    kode_cuaca: data.current.weather_code,
    waktu:      data.current.time,
  };
}

// Endpoint semua kota Jatim
app.get('/api/jatim', async (req, res) => {
  const results = await Promise.allSettled(KOTA_JATIM.map(fetchCuacaKota));
  res.json(results.map((r, i) => ({
    nama:   KOTA_JATIM[i].nama,
    status: r.status,
    data:   r.status === 'fulfilled' ? r.value : null,
    error:  r.status === 'rejected'  ? r.reason.message : null,
  })));
});

// Kecamatan Kota Kediri (3 kecamatan) + Kabupaten Kediri (26 kecamatan)
// + Desa-desa Ngadiluwih (detail)
const KECAMATAN_KEDIRI = [
  // Kota Kediri
  { nama: 'Mojoroto',          wilayah: 'Kota Kediri',       lat: -7.8050, lon: 111.9800 },
  { nama: 'Kota (Kediri)',     wilayah: 'Kota Kediri',       lat: -7.8166, lon: 112.0114 },
  { nama: 'Pesantren',         wilayah: 'Kota Kediri',       lat: -7.8300, lon: 112.0300 },
  // Kabupaten Kediri
  { nama: 'Gampengrejo',       wilayah: 'Kab. Kediri',       lat: -7.7800, lon: 112.0000 },
  { nama: 'Grogol',            wilayah: 'Kab. Kediri',       lat: -7.7600, lon: 112.0500 },
  { nama: 'Ngasem',            wilayah: 'Kab. Kediri',       lat: -7.8500, lon: 112.0700 },
  { nama: 'Banyakan',          wilayah: 'Kab. Kediri',       lat: -7.9200, lon: 111.9500 },
  { nama: 'Semen',             wilayah: 'Kab. Kediri',       lat: -7.9500, lon: 111.9800 },
  { nama: 'Mojo',              wilayah: 'Kab. Kediri',       lat: -7.9800, lon: 111.9200 },
  { nama: 'Kras',              wilayah: 'Kab. Kediri',       lat: -7.9300, lon: 112.0800 },
  { nama: 'Kandat',            wilayah: 'Kab. Kediri',       lat: -7.9600, lon: 112.1000 },
  { nama: 'Wates',             wilayah: 'Kab. Kediri',       lat: -7.9900, lon: 112.0500 },
  { nama: 'Ngancar',           wilayah: 'Kab. Kediri',       lat: -7.9700, lon: 112.2000 },
  { nama: 'Plosoklaten',       wilayah: 'Kab. Kediri',       lat: -7.9100, lon: 112.1800 },
  { nama: 'Gurah',             wilayah: 'Kab. Kediri',       lat: -7.8700, lon: 112.1500 },
  { nama: 'Puncu',             wilayah: 'Kab. Kediri',       lat: -7.9400, lon: 112.2500 },
  { nama: 'Kepung',            wilayah: 'Kab. Kediri',       lat: -7.9000, lon: 112.2200 },
  { nama: 'Kandangan',         wilayah: 'Kab. Kediri',       lat: -7.8400, lon: 112.1800 },
  { nama: 'Pare',              wilayah: 'Kab. Kediri',       lat: -7.7600, lon: 112.1900 },
  { nama: 'Badas',             wilayah: 'Kab. Kediri',       lat: -7.7400, lon: 112.1600 },
  { nama: 'Papar',             wilayah: 'Kab. Kediri',       lat: -7.7200, lon: 112.1200 },
  { nama: 'Purwoasri',         wilayah: 'Kab. Kediri',       lat: -7.6900, lon: 112.1500 },
  { nama: 'Pagu',              wilayah: 'Kab. Kediri',       lat: -7.7500, lon: 112.1000 },
  { nama: 'Plemahan',          wilayah: 'Kab. Kediri',       lat: -7.7100, lon: 112.0800 },
  { nama: 'Kunjang',           wilayah: 'Kab. Kediri',       lat: -7.6800, lon: 112.0600 },
  { nama: 'Tarokan',           wilayah: 'Kab. Kediri',       lat: -7.8600, lon: 111.9600 },
  { nama: 'Grogol (Selatan)',  wilayah: 'Kab. Kediri',       lat: -7.8200, lon: 111.9400 },
  { nama: 'Ringinrejo',        wilayah: 'Kab. Kediri',       lat: -7.8000, lon: 111.9200 },
  { nama: 'Kayen Kidul',       wilayah: 'Kab. Kediri',       lat: -7.7300, lon: 112.0300 },
  // Desa-desa Kecamatan Ngadiluwih (detail per desa)
  { nama: 'Ds. Banjarejo',     wilayah: 'Ngadiluwih',        lat: -7.8604, lon: 112.0109 },
  { nama: 'Ds. Ngadiluwih',    wilayah: 'Ngadiluwih',        lat: -7.8720, lon: 112.0050 },
  { nama: 'Ds. Purwokerto',    wilayah: 'Ngadiluwih',        lat: -7.8650, lon: 111.9980 },
  { nama: 'Ds. Branggahan',    wilayah: 'Ngadiluwih',        lat: -7.8780, lon: 112.0180 },
  { nama: 'Ds. Rembang',       wilayah: 'Ngadiluwih',        lat: -7.8830, lon: 112.0080 },
  { nama: 'Ds. Sumberejo',     wilayah: 'Ngadiluwih',        lat: -7.8550, lon: 112.0200 },
  { nama: 'Ds. Mangunrejo',    wilayah: 'Ngadiluwih',        lat: -7.8680, lon: 112.0250 },
  { nama: 'Ds. Tiru Kidul',    wilayah: 'Ngadiluwih',        lat: -7.8500, lon: 112.0050 },
  { nama: 'Ds. Tiru Lor',      wilayah: 'Ngadiluwih',        lat: -7.8450, lon: 112.0000 },
  { nama: 'Ds. Bedug',         wilayah: 'Ngadiluwih',        lat: -7.8750, lon: 111.9950 },
  { nama: 'Ds. Banyuanyar',    wilayah: 'Ngadiluwih',        lat: -7.8900, lon: 112.0100 },
  { nama: 'Ds. Wonorejo',      wilayah: 'Ngadiluwih',        lat: -7.8820, lon: 112.0300 },
];

// Endpoint detail kecamatan Kediri
app.get('/api/kediri', async (req, res) => {
  const results = await Promise.allSettled(
    KECAMATAN_KEDIRI.map(async (kec) => {
      const url = `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${kec.lat}&longitude=${kec.lon}` +
        `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m` +
        `&wind_speed_unit=kmh&timezone=Asia%2FJakarta`;
      const r = await fetch(url, { timeout: 8000 });
      if (!r.ok) throw new Error(`Open-Meteo ${r.status}`);
      const data = await r.json();
      return {
        ...kec,
        suhu:       data.current.temperature_2m,
        kelembaban: data.current.relative_humidity_2m,
        angin:      data.current.wind_speed_10m,
        arah_angin: data.current.wind_direction_10m,
        kode_cuaca: data.current.weather_code,
        waktu:      data.current.time,
      };
    })
  );
  res.json(results.map((r, i) => ({
    ...KECAMATAN_KEDIRI[i],
    status: r.status,
    data:   r.status === 'fulfilled' ? r.value : null,
    error:  r.status === 'rejected'  ? r.reason.message : null,
  })));
});

// Kecamatan Tulungagung (Kota + Kabupaten)
const KECAMATAN_TULUNGAGUNG = [
  { nama: 'Tulungagung',    wilayah: 'Kota Tulungagung', lat: -8.0657, lon: 111.9020 },
  { nama: 'Kedungwaru',     wilayah: 'Kab. Tulungagung', lat: -8.0450, lon: 111.9200 },
  { nama: 'Boyolangu',      wilayah: 'Kab. Tulungagung', lat: -8.0800, lon: 111.9300 },
  { nama: 'Kauman',         wilayah: 'Kab. Tulungagung', lat: -8.0550, lon: 111.8800 },
  { nama: 'Gondang',        wilayah: 'Kab. Tulungagung', lat: -8.0200, lon: 111.8500 },
  { nama: 'Pagerwojo',      wilayah: 'Kab. Tulungagung', lat: -7.9800, lon: 111.8800 },
  { nama: 'Sendang',        wilayah: 'Kab. Tulungagung', lat: -7.9500, lon: 111.9200 },
  { nama: 'Kalidawir',      wilayah: 'Kab. Tulungagung', lat: -8.1200, lon: 111.9500 },
  { nama: 'Ngunut',         wilayah: 'Kab. Tulungagung', lat: -8.1000, lon: 112.0000 },
  { nama: 'Sumbergempol',   wilayah: 'Kab. Tulungagung', lat: -8.0900, lon: 111.9700 },
  { nama: 'Rejotangan',     wilayah: 'Kab. Tulungagung', lat: -8.1300, lon: 112.0300 },
  { nama: 'Ngantru',        wilayah: 'Kab. Tulungagung', lat: -8.0300, lon: 111.9500 },
  { nama: 'Pakel',          wilayah: 'Kab. Tulungagung', lat: -8.0700, lon: 111.8300 },
  { nama: 'Campurdarat',    wilayah: 'Kab. Tulungagung', lat: -8.1500, lon: 111.9200 },
  { nama: 'Tanggunggunung', wilayah: 'Kab. Tulungagung', lat: -8.1800, lon: 111.8800 },
  { nama: 'Bandung',        wilayah: 'Kab. Tulungagung', lat: -8.1600, lon: 111.8500 },
  { nama: 'Besuki',         wilayah: 'Kab. Tulungagung', lat: -8.1900, lon: 111.9500 },
  { nama: 'Pucanglaban',    wilayah: 'Kab. Tulungagung', lat: -8.2200, lon: 111.9800 },
  { nama: 'Karangrejo',     wilayah: 'Kab. Tulungagung', lat: -7.9900, lon: 111.9000 },
];

// Kecamatan Blitar (Kota + Kabupaten)
const KECAMATAN_BLITAR = [
  // Kota Blitar
  { nama: 'Kepanjenkidul',  wilayah: 'Kota Blitar', lat: -8.0953, lon: 112.1608 },
  { nama: 'Sukorejo',       wilayah: 'Kota Blitar', lat: -8.0850, lon: 112.1500 },
  { nama: 'Sananwetan',     wilayah: 'Kota Blitar', lat: -8.0800, lon: 112.1700 },
  // Kab. Blitar
  { nama: 'Kanigoro',       wilayah: 'Kab. Blitar', lat: -8.1100, lon: 112.1400 },
  { nama: 'Talun',          wilayah: 'Kab. Blitar', lat: -8.0600, lon: 112.2000 },
  { nama: 'Selopuro',       wilayah: 'Kab. Blitar', lat: -8.1300, lon: 112.1800 },
  { nama: 'Kesamben',       wilayah: 'Kab. Blitar', lat: -8.0400, lon: 112.2500 },
  { nama: 'Wlingi',         wilayah: 'Kab. Blitar', lat: -8.0700, lon: 112.3200 },
  { nama: 'Doko',           wilayah: 'Kab. Blitar', lat: -8.0500, lon: 112.3800 },
  { nama: 'Gandusari',      wilayah: 'Kab. Blitar', lat: -8.0200, lon: 112.3000 },
  { nama: 'Garum',          wilayah: 'Kab. Blitar', lat: -8.0100, lon: 112.2200 },
  { nama: 'Nglegok',        wilayah: 'Kab. Blitar', lat: -7.9900, lon: 112.2000 },
  { nama: 'Sanankulon',     wilayah: 'Kab. Blitar', lat: -8.0300, lon: 112.1500 },
  { nama: 'Ponggok',        wilayah: 'Kab. Blitar', lat: -7.9700, lon: 112.1800 },
  { nama: 'Srengat',        wilayah: 'Kab. Blitar', lat: -7.9800, lon: 112.1200 },
  { nama: 'Wonodadi',       wilayah: 'Kab. Blitar', lat: -8.0000, lon: 112.0800 },
  { nama: 'Udanawu',        wilayah: 'Kab. Blitar', lat: -7.9600, lon: 112.0500 },
  { nama: 'Sutojayan',      wilayah: 'Kab. Blitar', lat: -8.1500, lon: 112.1000 },
  { nama: 'Kademangan',     wilayah: 'Kab. Blitar', lat: -8.1700, lon: 112.1300 },
  { nama: 'Panggungrejo',   wilayah: 'Kab. Blitar', lat: -8.2000, lon: 112.1000 },
  { nama: 'Wonotirto',      wilayah: 'Kab. Blitar', lat: -8.2300, lon: 112.0800 },
];

// Helper fetch cuaca per kecamatan
async function fetchKecamatan(list) {
  const results = await Promise.allSettled(
    list.map(async (kec) => {
      const url = `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${kec.lat}&longitude=${kec.lon}` +
        `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m` +
        `&wind_speed_unit=kmh&timezone=Asia%2FJakarta`;
      const r = await fetch(url, { timeout: 8000 });
      if (!r.ok) throw new Error(`Open-Meteo ${r.status}`);
      const data = await r.json();
      return { ...kec, suhu: data.current.temperature_2m,
        kelembaban: data.current.relative_humidity_2m,
        angin: data.current.wind_speed_10m,
        arah_angin: data.current.wind_direction_10m,
        kode_cuaca: data.current.weather_code,
        waktu: data.current.time };
    })
  );
  return results.map((r, i) => ({
    ...list[i], status: r.status,
    data:  r.status === 'fulfilled' ? r.value : null,
    error: r.status === 'rejected'  ? r.reason.message : null,
  }));
}

app.get('/api/tulungagung', async (req, res) => res.json(await fetchKecamatan(KECAMATAN_TULUNGAGUNG)));
app.get('/api/blitar',      async (req, res) => res.json(await fetchKecamatan(KECAMATAN_BLITAR)));

// Proxy RainViewer
app.get('/api/radar', async (req, res) => {
  try {
    const r = await fetch('https://api.rainviewer.com/public/weather-maps.json', { timeout: 8000 });
    if (!r.ok) throw new Error(`RainViewer ${r.status}`);
    res.json(await r.json());
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Proxy Gempa BMKG
app.get('/api/gempa', async (req, res) => {
  try {
    const [terkini, auto] = await Promise.all([
      fetch('https://data.bmkg.go.id/DataMKG/TEWS/gempaterkini.json', { timeout: 8000 }),
      fetch('https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json',    { timeout: 8000 }),
    ]);
    const dataTerkini = await terkini.json();
    const dataAuto    = await auto.json();
    res.json({
      terkini: dataTerkini.Infogempa.gempa,   // 15 gempa terakhir M≥5
      terbaru: dataAuto.Infogempa.gempa,       // gempa paling baru
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(PORT, () => {
  console.log(`\n✅  Dashboard Nowcasting Jatim`);
  console.log(`🌐  Buka browser: http://localhost:${PORT}\n`);
});
