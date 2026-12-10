# QROrder — white-label client demo

Ek engine, **4 restaurant identities**, customer app + **live admin panel** — koi backend nahi.
Sab kuch browser me chalta hai: orders localStorage + BroadcastChannel se **live sync** hote hain
(customer tab se order place karo, admin tab me turant dikh jayega, aur admin se status
advance karo toh customer ki progress bar bhi live update hoti hai).

## Run

Koi install nahi:

```powershell
cd F:\project\resturant\client-demo
python -m http.server 8321
```

Phir:

| URL | Kya |
|---|---|
| `http://localhost:8321/showcase.html` | **1 engine, 4 designs** — ad-video ka hero slide |
| `http://localhost:8321/index.html` | Customer app (Spice Garden) |
| `http://localhost:8321/index.html?resto=noir-cafe` | Wahi app, premium café |
| `http://localhost:8321/index.html?resto=neon-burger` | Neon street look |
| `http://localhost:8321/index.html?resto=frost-bowl` | Pastel dessert look |
| `http://localhost:8321/admin.html` | **Admin panel** (live orders, menu, tables, reports, settings) |

**Live sync demo (2 tabs):** ek tab me customer (`index.html`), doosri me admin
(`admin.html`). Customer order place kare → admin me **Received** dikhe. Admin "Start cooking"
→ customer ki status bar live aage badhe. Menu tab se dish ko out-of-stock karo → customer me
"SOLD OUT" lag jaye. Menu "live" band karo → customer "Menu closed" de.

## 4 designs, 1 engine

Design = sirf ek theme block (`data-vibe`). `shared.js` ke `RESTOS` me naya resto = naya entry
(name, logo, vibe, upiId, categories, dishes) — code change nahi. Yahi product ka core hai.

## UPI payment

`upi://pay?pa=<UPI ID>&am=<order total>` se QR client-side generate hota hai
(`qrcode.min.js`, offline). Gateway/account nahi. Admin → Settings me UPI ID change hota hai,
customer ka payment QR usi UPI ID se banta hai.

## QR fraud-guard

Table cards (Admin → Tables) me har QR = `?resto=X&table=N&tk=<token>` — order usi table pe
lock hota hai (UI me table badge intentionally nahi). Token ~1 hr life. Ghar se scan kiya toh
bhi order khali table pe jayega → staff reject.

## Cartoon images (tripo)

```
img/<resto-id>/<dish-id>.png      # e.g. img/spice-garden/fried-rice.png
```

Tripo se generate karke wahan daalo (transparent bg). File mile toh dish pe photo, na mile toh
emoji tile fallback — demo bina image ke bhi chalta hai.

Prompt: `glossy 3D cartoon sticker illustration of {dish}, cute, soft studio light,
slightly top-down, plain white background, playful, no text, no words`

## Admin panel (single person, easy)

- **Orders** — live feed, one-tap status (Received → Cooking → Ready → Served), cancel, new-order beep
- **Menu** — live on/off + per-dish out-of-stock
- **Tables & QR** — cards generate + print
- **Reports** — open/served/revenue/avg, payment mix, top items
- **Settings** — UPI ID + display name (customer payment QR pe reflect hota hai)

## Files

```
index.html      customer app (4 identities)
admin.html      admin console
shared.js       config (4 restos) + live-sync store (localStorage + BroadcastChannel)
qrcode.min.js   QR encoder (local, offline)
showcase.html   4 designs side-by-side (ad-video slide)
img/            tripo cartoon images yahan aayengi
```
