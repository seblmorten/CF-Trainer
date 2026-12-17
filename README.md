# CF-Trainer

Træningsapp i corporate finance og M&A, lavet som web-app (PWA). Den kan installeres på telefonen fra browseren og virker uden internet.

**Installér på iPhone:** Åbn adressen i Safari, tryk på Del-ikonet og vælg Føj til hjemmeskærm.
**Installér på Android:** Åbn adressen i Chrome og tryk på Installér, eller vælg Installér app i menuen.

## Opdatering
Hele appen ligger i `index.html`. Når en ny version lægges op, henter appen den selv og viser "Ny version er klar". `sw.js` får automatisk et nyt versionsnummer ved hver opbygning.

## Filer
- `index.html`: selve appen
- `pwa.js`: offline, opdateringsbesked og installationshjælp
- `sw.js`: service worker (version e31ee94644)
- `manifest.webmanifest`, `icons/`: navn og ikoner
- `fonts/`: Inter, IBM Plex Mono og Fraunces (SIL Open Font License), så skrifterne også virker uden internet

Fremskridt gemmes på enheden. Brug "Flyt fremskridt" i menuen for at flytte det mellem enheder.
