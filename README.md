# 🌩️ Nowcasting Jawa Timur

Dashboard monitoring cuaca real-time berbasis Node.js.

## Fitur
- Radar hujan real-time (RainViewer) — Pulau Jawa & seluruh Indonesia
- Prakiraan cuaca 13 kota Jawa Timur
- Detail kecamatan: Kediri, Tulungagung, Blitar
- Layer bencana: Gempa (BMKG), Gunung Berapi, Rawan Banjir
- Animasi pergerakan hujan 2 jam terakhir

## Cara Jalankan

### Lokal
```bash
npm install
node server.js
# Buka http://localhost:3000
```

### Dengan PM2 (production)
```bash
npm install -g pm2
pm2 start server.js --name cuaca
pm2 save
pm2 startup
```

## Sumber Data
- Radar: [RainViewer](https://www.rainviewer.com)
- Cuaca kota: [Open-Meteo](https://open-meteo.com)
- Gempa: [BMKG](https://data.bmkg.go.id)
- Gunung: [MAGMA ESDM](https://magma.esdm.go.id)
