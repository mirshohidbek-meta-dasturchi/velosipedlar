# VeloOlam

VeloOlam — HTML, CSS va Vanilla JavaScript asosidagi velosipedlar katalogi.

## Tarkib
- `index.html`, `style.css`, `responsive.css`, `script.js`
- `products.js` — 57 ta mahsulot
- `assets/images/` — 57 ta original rasm nomi saqlangan, 4:3 formatga moslashtirilgan
- `api/order.js` — Telegram buyurtma endpointi (server katalogi sozlangandan keyin)
- `translations.js`, `cart.js`, `auth.js`, `checkout.js` — keyingi integratsiya uchun alohida modullar

## Ishga tushirish
Oddiy katalogni `index.html` faylini brauzerda ochib ko‘rish mumkin. API va Telegram uchun Vercel CLI yoki Vercel deploy kerak.

## Kategoriyalar va rasmlar
Rasmlar vizual ko‘rib chiqilib kategoriyalarga ajratildi. Bolalar kategoriyasi faqat bolalar o‘lchamidagi/bolalar uchun ko‘rinadigan modellardan tuzildi. Uch g‘ildirakli kategoriya alohida. Ayrim modellar bir nechta tegishli kategoriyada ko‘rinishi mumkin (masalan, bolalar uch g‘ildirakli modeli).

Hero qismidagi stiker emoji o‘rniga foydalanuvchi yuborgan velosiped rasmi (`photo_19...jpg`) ishlatildi. Barcha mahsulot rasmlari 1200×900 oqish neytral canvas ichida `object-fit: contain` bilan ko‘rsatiladi; asl fayl nomlari o‘zgartirilmagan.

## Telegram sozlash
1. Telegram'da @BotFather orqali bot yarating.
2. Bot tokenini oling va botga `/start` yuboring.
3. Chat ID raqamingizni aniqlang.
4. GitHub repository'ni Vercel'ga ulang.
5. Vercel → Project → Settings → Environment Variables ichida:
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`
   - `PRODUCT_CATALOG_JSON`
6. `PRODUCT_CATALOG_JSON` qiymatiga server ishonadigan mahsulotlar katalogini JSON sifatida kiriting. Kalitlar mahsulot IDlari, qiymatlar esa `name` va `price` bo‘lsin. Masalan: `{"1":{"name":"VeloOlam Trike 01","price":787500}}`
7. Save qilib qayta deploy qiling.

**Xavfsizlik:** Bot token frontendga joylashtirilmagan. API narxni brauzerdan olmaydi, `PRODUCT_CATALOG_JSON` server muhitidan tekshiradi. Katalog to‘liq kiritilmasa, API buyurtmani qabul qilmaydi. Ushbu boshlang‘ich versiyada rate limiting va persistent order database qo‘shilmagan; production uchun qo‘shish zarur.

## Eslatma
Savatcha localStorage'da saqlanadi. Login/ro‘yxatdan o‘tish hozircha faol emas — xavfsiz autentifikatsiya uchun backend va ma’lumotlar bazasi kerak. Uch tilli tarjima lug‘ati boshlang‘ich holatda berilgan, barcha interfeys matnlariga tatbiq etilmagan. Buyurtma tugmasi API sozlamalari bo‘lmaguncha buyurtma qabul qilingan deb ko‘rsatmaydi.
