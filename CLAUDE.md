# Lista życzeń Kuby — strona na GitHub Pages

Statyczna strona (bez buildu, bez frameworków) z interaktywną listą pomysłów na prezenty.
Link wysyłany rodzinie/znajomym. Komunikacja z użytkownikiem i treść strony: **po polsku**.

## Pliki
- `wishlist.js` — **cała treść** (kategorie, prezenty, rozmiary, intro). 99% zmian dzieje się tutaj.
- `index.html` — wygląd i logika (CSS + JS inline). Ruszać tylko przy zmianach designu/funkcji.
- `Lista Życzeń.docx`, `przewodnik-*.pdf` — prywatne materiały źródłowe; **nie commitować** (są w `.gitignore`).
  PDF to płatny AppBook (Marcin Nawrocki) — nie publikować go ani jego obrazków; wolno brać z niego linki do sklepów.

## Jak dodać / zmienić prezent
1. Dopisz obiekt do `ITEMS` w `wishlist.js` (opis pól jest w komentarzu na górze pliku).
2. `why` piszemy w 1. osobie, ciepło i krótko — jak Kuba by to powiedział. Nie wymyślaj preferencji
   (kolorów, marek, zapachów), których Kuba nie podał — jeśli brakuje, zapytaj albo zostaw ogólnie.
3. `what` — wyjaśnienie dla laika (babcia/ciocia ma zrozumieć, co to jest).
4. `tips` — konkrety: rozmiar, kolor, skład, na co uważać. Dozwolony prosty HTML (`<b>`, `<i>`).
5. `links` — przykładowe produkty. Usuwaj parametry śledzące z URL-i (`utm_*`, `gclid`, `gad_*` itd.).
   Linki do produktów w AppBooku: wyciąga się je z adnotacji PDF (pypdf, `/Annots` → `/A` → `/URI`);
   katalog dodatków to strony ~465–497.
6. `favorite: true` = odznaka „★ zawsze trafiony”.

## Rozmiary Kuby
- Buty / prawidła / kapcie: 42 · Skarpety: 41–43 · Kaszkiet/czapka: 57 · Swetry/kamizelki: M (S–L też OK, nie trzymać się ściśle)

## Podgląd i publikacja
- Podgląd: otwórz `index.html` w przeglądarce (działa z dysku, bez serwera).
- Książki: lista ładowana NA ŻYWO w przeglądarce z widżetu Goodreads (`review/custom_widget/150720742.Kuba?shelf=wishlist`) — nic nie trzeba synchronizować. Goodreads blokuje headless (403), więc testuj na lokalnej kopii z zapisaną odpowiedzią widżetu.
- Publikacja: `git add -A && git commit -m "..." && git push` — GitHub Pages odświeża stronę w ~1 min.
- Repo: https://github.com/lista-kuby/lista-kuby.github.io (organizacja lista-kuby, celowo nie na profilu m-Jakub) · Strona: https://lista-kuby.github.io/
- Commity podpisuj jako `Lista życzeń <lista-zyczen@localhost>` (ustawione w lokalnym git config) — żeby nie trafiały do aktywności na profilu Kuby.
