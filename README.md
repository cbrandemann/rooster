# Rooster — Zermelo App voor Ouders

## Installeren (5 minuten)

### Stap 1 — Upload naar Netlify

1. Ga naar **[netlify.com/drop](https://netlify.com/drop)**
2. Sleep de hele **zermelo-app map** (of de ZIP) naar het vlak
3. Netlify geeft je een URL zoals `https://jouw-naam-abc123.netlify.app`

> De app werkt alleen via Netlify (of een andere server), **niet** door het HTML-bestand direct te openen.  
> Dit komt doordat de Zermelo API CORS-beveiliging heeft — de Netlify Edge Function lost dit op.

### Stap 2 — App installeren op Android

1. Open de Netlify-URL in **Chrome** op je Android telefoon
2. Tik op de drie puntjes (⋮) rechts boven → **"Toevoegen aan startscherm"**
3. De app installeert als native app met icoon

### Stap 3 — Koppelcodes ophalen

Voor **elk kind** apart:
1. Laat het kind inloggen op `https://<school>.zportal.nl`
2. Klik rechtsboven op de naam → **Koppel App**
3. Kopieer de 9-cijferige code (geldig 60 minuten)

### Stap 4 — App instellen

1. Open de app → vul de **schoolcode** in (deel vóór `.zportal.nl`)
2. Vul naam + koppelcode in voor beide kinderen
3. Tik op **Verbinding maken**

---

## Functies

- Dag- en weekweergave met kleurcodering per kind
- Automatisch vernieuwen elke 10 minuten
- Melding bij uitval of roosterwijziging
- Werkt offline (toont laatste bekende rooster)
- Tik op een les voor details (docent, lokaal, klas)

## Bestandsstructuur

```
zermelo-app/
├── index.html                          # De app
├── manifest.json                       # PWA-installatie
├── sw.js                               # Service Worker (offline + meldingen)
├── netlify.toml                        # Netlify configuratie
├── netlify/edge-functions/
│   └── zermelo-proxy.js               # CORS-proxy voor Zermelo API
├── icon-192.png
└── icon-512.png
```

## Privacy

Alle data gaat rechtstreeks van jouw browser naar Zermelo — via de Edge Function als doorgeefluik.  
De Edge Function slaat **niets op**: het stuurt het verzoek door en geeft het antwoord terug.  
Tokens worden uitsluitend lokaal op jouw telefoon opgeslagen.
