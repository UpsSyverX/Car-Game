# Scrapdash hochladen

Stand 25.12.2026. Die Bedingungen stammen aus einer Websuche, nicht aus einem Vertrag. Vor jeder Anmeldung auf der Seite selbst prüfen.

Titelbild, Vorschau und vier Bilder liegen in diesem Ordner.

## Pakete

| Datei | Für |
|---|---|
| scrapdash-plain.zip | itch.io, Game Jolt, Wavedash, Kongregate, Armor Games, Addicting Games, JoltArcade, CoolGames. Ohne Werbung |
| scrapdash-crazygames.zip | CrazyGames |
| scrapdash-gamepix.zip | GamePix |
| scrapdash-playgama.zip | Playgama |

Diese vier brauchen Nummern, die es erst nach dem Anlegen des Spiels auf der Seite gibt. Dann bauen:

- Y8: `ID=<App ID> ID2=<Game ID> npm run pack -- y8`
- Lagged: `ID=<Dev ID> ID2=<Publisher ID> npm run pack -- lagged`
- GameMonetize: `ID=<Game ID> npm run pack -- gamemonetize`
- GameDistribution: `ID=<Game ID> npm run pack -- gamedistribution`

Werbung kommt nur zwischen zwei Rennen, nie vor dem ersten, nie in Gruppenrennen, höchstens alle 3 Minuten. Spiel und Ton halten dabei an. Getestet mit nachgebauten Werbe-Skripten (`node tools/ads.cjs`), nicht mit echter Werbung: das geht erst in der Vorschau der jeweiligen Seite. Dort prüfen: erscheint die Werbung nach dem ersten beendeten Rennen bei "Race again", und läuft das Spiel danach weiter?

## Reihenfolge

1. itch.io, Game Jolt (fertiges Paket, ohne Werbung)
2. Y8, GamePix (erlauben KI-Spiele laut Websuche), CrazyGames (Testphase ohne Werbetechnik)
3. Wavedash, Kongregate, CoolGames
4. Playgama, Lagged, GameMonetize
5. GameDistribution zuletzt: verteilt weit, und die Fassung muss überall gleich sein

## Mit Einnahmen

| Seite | Anteil für uns | Zu klären |
|---|---|---|
| CrazyGames | nicht veröffentlicht | Geld erst nach der Testphase, Auszahlung ab 100 Euro, eigenes SDK |
| Y8 | 50 % | eigenes Google-AdSense-Konto nötig, y8.com/upload |
| GamePix | 50 % netto | Auszahlung ab 100 Euro, eigenes SDK, partners.gamepix.com/developers |
| Kongregate | 70 % (Einführungsangebot 2026) | Prüfung vor der Freigabe |
| Playgama | 70 % netto, ab 1000 $ mehr | eigenes SDK, playgama.com/developers |
| Lagged | 50 % | Google AdSense, vielleicht nur mit Einladung, lagged.dev |
| GameMonetize | 45 % | eigenes SDK |
| GameDistribution | 33 % netto | Auszahlung ab 100 Euro, eigenes SDK |
| CoolGames | Beteiligung oder fester Betrag, wird verhandelt | Bewerbung per Formular, coolgames.com |
| Wavedash | Anteil am Creator Fund nach Spielzeit, keine Werbung | Auszahlung über Stripe, docs.wavedash.com/publishing/creator-fund, KI-Regeln klären |

## Ohne Werbeeinnahmen

itch.io (Spenden), Game Jolt, Armor Games (Bewerbung), Addicting Games (Bewerbung, Vorschaubild 720x468), JoltArcade (nimmt KI-Spiele ausdrücklich)

Nicht: Newgrounds (keine Spiele, die per KI-Anweisung entstanden sind). Poki und Yandex Games (vom Besitzer gestrichen). Gamealia und PlayKovo (zahlten laut Websuche noch nichts aus). Famobi (verlangt einen Nachweis der Steuerregistrierung, ein Entwickler berichtet von nicht ausgezahltem Geld).

## Macht der Besitzer selbst

Konten anlegen, Passwörter, Bedingungen annehmen, Alter bestätigen, Steuer- und Bankangaben. Vor jedem Veröffentlichen fragen.

## Angaben zum Ausfüllen

- Title: Scrapdash
- Short: Race rusty buggies through desert, snow, swamp and circuit. Alone or with friends through a link.
- Genre: Racing. Tags: racing, 3d, multiplayer, arcade, driving, cars, off-road, browser
- Controls: WASD or arrows drive, Space drifts, Shift nitro, E uses the item, R back on the road, Esc pause. Gamepad and touch work too.
- Embed: 1280 x 720, fullscreen button on, mobile friendly, landscape
- AI: The game's code, models and sounds were made with the help of an AI assistant. (Ehrlich angeben, wo danach gefragt wird.)

### Description

Bolt on some nitro and go. Scrapdash is an arcade racer about rusty off-road buggies on four very different tracks: a red canyon, an icy mountain pass, a swamp in the rain and a race circuit.

- Drift to fill your nitro
- Drive through the cubes for items: a rocket, a star, and things that belong to the track, from a tumbleweed to a rolling log
- Five computer rivals, or up to eight drivers with friends through a link
- Paint your car, pick a flag, set laps and top speed
- Runs in the browser on computers and phones, no account needed
