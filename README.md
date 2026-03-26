# 🌩️ Nowcasting Jawa Timur

Dashboard monitoring cuaca real-time berbasis Node.js.

## Fitur
- Radar hujan real-time (RainViewer) — Pulau Jawa & seluruh Indonesia
- Prakiraan cuaca 13 kota Jawa Timur
- Detail kecamatan: Kediri, Tulungagung, Blitar
- Layer bencana: Gempa (BMKG), Gunung Berapi, Rawan Banjir
- Animasi pergerakan hujan 2 jam terakhir

## Cara Jalankan

### Lokal (Windows)
```bash
npm install
node server.js
# Buka http://localhost:3000
```

### Deploy ke Server Linux (Ubuntu/Debian)

**1. Update sistem**
```bash
sudo apt update && sudo apt upgrade -y
```

**2. Install Node.js 18+**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
node -v && npm -v
```

**3. Install Git**
```bash
sudo apt install -y git
```

**4. Clone repo & install dependensi**
```bash
git clone https://github.com/username/cuaca.git
cd cuaca
npm install
```

**5. Jalankan aplikasi**
```bash
node server.js
# Buka http://ip-server:3000
```

### Dengan PM2 (agar tetap jalan di background)
```bash
npm install -g pm2
pm2 start server.js --name cuaca
pm2 save
pm2 startup
```

### Dengan Nginx (akses lewat port 80)
```bash
sudo apt install -y nginx
```

Edit konfigurasi Nginx:
```bash
sudo nano /etc/nginx/sites-available/cuaca
```

Isi dengan:
```nginx
server {
    listen 80;
    server_name ip-server-atau-domain-kamu;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Aktifkan dan restart Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/cuaca /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## Sumber Data
- Radar: [RainViewer](https://www.rainviewer.com)
- Cuaca kota: [Open-Meteo](https://open-meteo.com)
- Gempa: [BMKG](https://data.bmkg.go.id)
- Gunung: [MAGMA ESDM](https://magma.esdm.go.id)
