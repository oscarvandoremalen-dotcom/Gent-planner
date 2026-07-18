# ’t Plannerke — een dag in Gent voor twee

Mobielvriendelijke webapp die keuzestress wegneemt: kies dag, dagdeel, sfeer, budget en weer, en krijg direct een realistisch dagplan langs de "daglijn" — met looptijden, openingstijden, richtprijzen en per stop het waarom.

## Starten

1. Open `index.html` in een browser (dubbelklikken volstaat) — op telefoon: bestand naar je toestel sturen (AirDrop/mail/Drive) en openen, of even hosten:
2. Optioneel lokaal serveren: `python3 -m http.server 8000` in deze map → `http://localhost:8000` (op telefoon: zelfde wifi, `http://<ip-van-je-laptop>:8000`).

## Als app installeren (PWA)

De app is een Progressive Web App: gehost via **https** (bijv. GitHub Pages) is hij installeerbaar en werkt hij daarna volledig offline.

1. Zet **alle** bestanden uit deze map online (index.html, manifest.json, sw.js en de drie icon-*.png-bestanden) — bij GitHub Pages: repository aanmaken, bestanden erin slepen, Settings → Pages → branch `main` als bron.
2. Open de link op je telefoon en installeer:
   - **iPhone (Safari):** Delen-knop → "Zet op beginscherm".
   - **Android (Chrome):** menu ⋮ → "App installeren" (of de installatie-melding onderin).
3. De app opent daarna zonder browserbalk, met eigen icoon (de drie torens), en blijft werken zonder internet — de service worker cachet de hele app-schil bij het eerste bezoek.

Nieuwe versie uitbrengen? Pas de bestanden aan én verhoog `VERSIE` in `sw.js` (bijv. naar `plannerke-v2`); bezoekers krijgen de update bij hun volgende bezoek en oude caches worden opgeruimd.

Let op: service workers werken alleen via https of localhost. Open je het bestand rechtstreeks (file://), dan werkt de app gewoon, alleen zonder installatie-optie — daar vangt de code zelf netjes op.

Geen build, geen dependencies, geen API-sleutels, geen omgevingsvariabelen. Eenmaal geïnstalleerd als PWA werkt de app volledig offline; alleen de uitgaande links (bron/kaart) hebben internet nodig en lettertypes vallen zonder netwerk terug op systeemfonts.

## Belangrijkste keuzes

- **Eén HTML-bestand, vanilla JS.** Betrouwbaarst en eenvoudigst uitvoerbaar: niets te installeren, niets dat kan uitvallen, makkelijk verder te ontwikkelen.
- **Samengestelde gids in plaats van live API's.** Live databronnen vereisen sleutels en kunnen uitvallen; daarom een zorgvuldig samengestelde dataset (34 plekken) met per item bronlink, status­label en controle­datum. De bronlink ís de terugvaloptie.
- **Planner met harde randvoorwaarden.** Het dagplan respecteert openingstijden (incl. laatste-toegangstijden), sluitingsdagen per weekdag, budgetklasse, binnen/buiten bij regen en loopafstanden (haversine × omwegfactor, ±5 km/u). Stops overlappen nooit.
- **Gentse Feesten-bewust.** 17–26 juli 2026 (geverifieerd): feestdatums krijgen een banner, het avondprogramma weegt de pleinen mee en de speciale theater-rondvaart verschijnt alleen op feestdagen.
- **Geen onomkeerbare acties.** De app reserveert en betaalt niets; links openen alleen officiële sites of de kaart. Er wordt niets opgeslagen of verstuurd (ook geen localStorage).

## Gegevens en beperkingen

- **Geverifieerd op 17 jul 2026** (officiële bronnen): Gentse Feesten-datums en -opzet (gentsefeesten.stad.gent, visit.gent.be), Sint-Baafskathedraal/Lam Gods-uren en restauratiestatus (sintbaafskathedraal.be), rondvaart Graslei prijs/uren en Feesten-theatertocht (gent-watertoerist.be), laatste tickets Gravensteen 16.40 u (visit.gent.be), MSK-restauratieatelier-regeling.
- **"Kan gewijzigd zijn"**: typische openingstijden en richtprijzen van horeca, musea en winkels — betrouwbaar maar niet vandaag herbevestigd; elke kaart toont dat label plus de bron om het na te kijken. Tijdens de Feesten gelden vaak afwijkende uren.
- Geen live drukte, wachttijden of weersverwachting (KMI-link staat in Info). Looptijden zijn schattingen.

## Uitgevoerde controles

- `node --check` op alle JavaScript (syntax).
- Geautomatiseerde tests op de planlogica in 7+ scenario's (dagdelen, sfeer­combinaties, budget 1–3, regen, feest- en niet-feestdagen): geen overlappende stops, geen gesloten plekken, geen items ver boven budget, geen Feesten-items buiten 17–26 juli, alle slots gevuld.
- Consistentiecheck: alle in JS gebruikte element-id's bestaan in de HTML; alle bron-urls zijn https.
- Handmatige controle van lege/fout-toestanden (leeg slot → uitleg + doorverwijzing naar Ontdek; klembord-fallback; "vandaag gesloten"-weergave).
