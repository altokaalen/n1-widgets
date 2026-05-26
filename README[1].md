# N1 Widgeti - GitHub Pages setup

## Kako postaviti widget na GitHub Pages (korak po korak)

### Korak 1: Otvorite GitHub repozitorij
1. Idite na github.com i prijavite se
2. Kliknite **+** gore desno → **New repository**
3. Naziv: `n1-widgets` (ili po želji)
4. Označite **Public**
5. Označite **Add a README file**
6. Kliknite **Create repository**

### Korak 2: Upload widget fileova
1. U novom repu kliknite **Add file** → **Upload files**
2. Povucite cijeli folder `sp2026-slider` (sa sva tri filea: index.html, style.css, script.js)
3. Dolje napišite commit poruku (npr. "Dodao SP 2026 slider")
4. Kliknite **Commit changes**

### Korak 3: Aktivirajte GitHub Pages
1. U repu kliknite **Settings** (gore desno)
2. U lijevom meniju kliknite **Pages**
3. Pod **Source** izaberite **Deploy from a branch**
4. **Branch:** `main`, **Folder:** `/ (root)`
5. Kliknite **Save**
6. Pričekajte 1-2 minute - dobit ćete URL tipa:
   `https://VASEKORISNICKOIME.github.io/n1-widgets/`

### Korak 4: Testirajte widget
Otvorite u browseru:
`https://VASEKORISNICKOIME.github.io/n1-widgets/sp2026-slider/`

Trebao bi se prikazati slider.

### Korak 5: Ugradite na N1 portal
Pošaljite ovaj kod dev timu (i objasnite da treba dopustiti `widgets-domena` u CSP `frame-src` direktivi):

```html
<iframe
  src="https://VASEKORISNICKOIME.github.io/n1-widgets/sp2026-slider/"
  sandbox="allow-scripts"
  loading="lazy"
  referrerpolicy="no-referrer"
  title="BiH na SP 2026 - Zmajevi"
  style="width:100%;border:0;height:340px;display:block;"
  scrolling="no">
</iframe>
```

## Što je sigurnije u ovoj verziji vs. originalu

| Promjena | Zašto je sigurnije |
|----------|-------------------|
| HTML/CSS/JS u zasebnim fileovima | Nema inline skripti, kompatibilno sa strožom CSP |
| `textContent` umjesto `innerHTML` | Eliminira XSS rizik ako podaci dođu iz vanjskog izvora |
| Hostano na github.io | Potpuna izolacija od n1info.ba domene |
| Ugrađeno kroz sandbox iframe | Widget ne može pristupiti kolačićima, sesijama ili DOM-u portala |
| `referrerpolicy="no-referrer"` | Ne curi info o tome odakle korisnik dolazi |

## Što reći dev timu

> "Postavio sam widget na vlastiti GitHub Pages hosting. Tražim samo da dodate iframe na naslovnu - widget je u sandboxu i ne može pristupiti n1info.ba sesijama, cookies ili DOM-u. Ako vam treba dodatak CSP-u, samo `frame-src https://VASEKORISNICKOIME.github.io` (ili širi whitelist za github.io ako planirate više widgeta)."

Ovo je pristup koji koriste BBC, Reuters, NYT za interaktivne grafike.

## Buduće widgete

Za svaki novi widget napravite novi folder u istom repu:
```
n1-widgets/
├── sp2026-slider/
├── kalkulator-plata/
├── kviz-historija/
└── ...
```

Svaki ima vlastiti URL i svaki se ubacuje kao zaseban iframe.
