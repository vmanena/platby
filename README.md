# Plaťte bezpečně

[Průvodce bezpečným placením](https://platby.manena.info/) používá Astro.

## Jak upravit text

V adresáři [obsah](obsah) otevřete příslušnou sekci, například [Kterou kartou zaplatit?](obsah/vyber.md). Každý blok oddělený prázdným řádkem odpovídá jednomu místu v šabloně. Zachovejte pořadí a počet bloků. Používejte **tučný text**, odkazy a zpětné lomítko na konci řádku pro zalomení uvnitř bloku.

Po změně na hlavní větvi GitHub Actions sestaví a uloží index.html. Ten ručně neupravujte. Ostatní statické soubory zůstávají v kořeni webu.

## Vývoj

Použijte Node.js 24, spusťte `npm ci` a `npm run build`. Výslednou stránku najdete v dist/index.html. Při přidání nového bloku doplňte odpovídající pozici do src/template.html. Čísla pozic začínají v každé sekci jedničkou.
