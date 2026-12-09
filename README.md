# Polulle – Etelä-Suomen päiväreitit

Yhden sivun sivusto viidestä lyhyestä luontoreitistä Etelä-Suomessa. Tehty Bootstrap 5 -kurssityönä (Digitekniikat, oppimistehtävä 3).

**Sivusto:** https://mimari-fi.github.io/polulle/

> Kurssityö. Reittitiedot ovat oikeita, mutta kuvat ovat kuvituskuvia eivätkä esitä kyseisiä reittejä.

## Bootstrap-komponentit

| Vaadittu | Missä sivulla |
| --- | --- |
| Responsiivinen navigaatio + hampurilaisvalikko | Navigaatio (alle 992 px) |
| Kuvakaruselli | Esittely |
| Ruudukko (grid) | Miksi päiväretki?, reittikortit |
| Kortit | Reitit |
| Haitari | Ennen lähtöä |
| Taulukko | Reittien vertailu |
| **Lisäkomponentti: Modal** | Reittikorttien "Lisätietoja"-napit |

Lisäksi Alert (kurssityöilmoitus) ja Badge (vaativuustunnisteet).

## Tekniikat

- HTML, CSS ja vähän JavaScriptiä
- Bootstrap 5.3.9 (CDN, `integrity`-tarkistussummalla)
- Oma ulkoasu Bootstrapin CSS-muuttujilla (`css/style.css`), ei Sass-käännöstä
- Fontit omasta reposta, ei ulkoisesta palvelusta

## Saavutettavuus

Tavoitteena WCAG 2.2 AA. Testattu W3C-validaattorilla (0 virhettä), WAVElla, axe-coren testeillä, näppäimistöllä, mobiilissa, 200 % zoomilla ja PageSpeed Insightsilla (mobiili: 96-98 / 100 / 100 / 100).

## Tiedostot

```
index.html          koko sivu
css/style.css       omat tyylit ja värit
js/main.js          sulkee mobiilivalikon, kun linkkiä painetaan
img/                optimoidut kuvat (WebP)
fonts/              fonttitiedostot ja niiden lisenssit
```

## Lähteet

- **Reittitiedot:** [luontoon.fi](https://www.luontoon.fi) ja Metsähallitus (tarkistettu 7.12.2026)
- **Kuvat:** [Unsplash](https://unsplash.com/license) – kuvaajat on mainittu sivulla kuvien yhteydessä ja alatunnisteessa
- **Fontit:** Bitter ja Source Sans 3, SIL Open Font License ([Fontsource](https://fontsource.org))

## Tekoälyn käyttö

Toteutettu tekoälyavusteisesti (Claude). Tekoäly kirjoitti koodin ja haki tiedot. Tekijä teki suunnittelu- ja ulkoasuvalinnat, tarkisti jokaisen vaiheen sekä testasi ja hyväksyi lopputuloksen. Prosessi on kuvattu tarkemmin kehittäjän päiväkirjassa.
