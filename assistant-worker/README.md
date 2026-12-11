# Sitedeki AI asistan – kurulum

Sohbet kutusu (`js/assistant.js`) bu klasördeki küçük sunucuya (Cloudflare Worker) mesaj gönderir.
Worker, Anthropic API anahtarını gizli tutar ve Claude'a sorar. Anahtar asla sitenin koduna girmez.

## 1. Anthropic API anahtarı
1. https://platform.claude.com adresinde hesap açın, **Billing** bölümünden kredi yükleyin (5–10 $ yeterli).
2. **Settings → Limits** kısmında aylık harcama limiti koyun (örneğin 10 $).
3. **API Keys → Create Key** ile bir anahtar oluşturun ve kopyalayın.

## 2. Cloudflare Worker'ı yayınlamak
Bilgisayarınızda Node.js kurulu olmalı. Bu klasörde:

```bash
cd assistant-worker
npm install
npx wrangler login                          # ücretsiz Cloudflare hesabı ile giriş
npx wrangler secret put ANTHROPIC_API_KEY   # 1. adımdaki anahtarı yapıştırın
npx wrangler secret put OWNER_PASSWORD      # özel mod için uzun bir şifre belirleyin
npm run deploy
```

Komut sonunda `https://salih-assistant.<hesap-adınız>.workers.dev` gibi bir adres verir.

## 3. Siteye bağlamak
`index.html` dosyasının sonundaki satıra bu adresi yazın:

```html
<script>window.SALIH_ASSISTANT_URL = "https://salih-assistant.<hesap-adınız>.workers.dev";</script>
```

Adres boş kaldığı sürece sohbet kutusu sitede görünmez.

## Kullanım
- **Ziyaretçi modu:** sağ alttaki butona tıklayan herkes sizin hakkınızda soru sorabilir.
  Asistan yalnızca `src/knowledge.js` dosyasındaki bilgileri kullanır.
- **Özel mod:** siteyi `https://salihuyar38.github.io/?owner` adresiyle açın, kilit ikonuna basıp şifrenizi girin.
  Bu modda başvuru yazısı, e-posta, mülakat hazırlığı gibi işlerde yardım eder ve web'de arama yapabilir.

## Ayarlar
- Asistanın bildiklerini değiştirmek: `src/knowledge.js` → sonra `npm run deploy`.
  Telefon, adres gibi özel bilgileri buraya yazmayın.
- Model: `wrangler.toml` içindeki `MODEL`. Varsayılan `claude-opus-5-5`; maliyet önemliyse `claude-haiku-5-5` çok daha ucuzdur.
- Ziyaretçi limiti: IP başına dakikada 10 mesaj (`wrangler.toml` → `ratelimits`).
- Yerelde test: `.dev.vars` dosyasına `ANTHROPIC_API_KEY=...`, `OWNER_PASSWORD=...` ve
  `ALLOWED_ORIGINS=http://localhost:8000` yazıp `npm run dev`.
