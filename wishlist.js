// ============================================================
//  LISTA ŻYCZEŃ — DANE
//  Tu edytujesz treść strony. Wygląd jest w index.html.
//  Każdy prezent to obiekt w tablicy ITEMS. Pola:
//    id        – unikalny, krótki, bez spacji (służy do linków #id)
//    cat       – id kategorii z CATEGORIES
//    emoji     – ikonka na karcie
//    title     – nazwa
//    teaser    – jedno zdanie widoczne bez rozwijania
//    price     – orientacyjnie, np. "ok. 35 zł" (opcjonalne)
//    favorite  – true = oznaczenie „zawsze trafiony” (opcjonalne)
//  Kategoria może mieć pole note – krótka notka wyświetlana pod jej nazwą.
//    why       – dlaczego tego chcę (moimi słowami)
//    what      – co to w ogóle jest (dla osób, które nie wiedzą)
//    tips      – lista wskazówek: rozmiar, kolor, na co uważać
//    links     – lista { label, url, note? } – przykładowe produkty
//    vinted    – fraza do wyszukania na Vinted (opcjonalne) → odznaka „♻ Vinted” + link do wyszukiwania
// ============================================================

window.WISHLIST = {
  owner: "Kuba",
  ownerGen: "Kuby", // dopełniacz: „Lista życzeń Kuby”
  intro:
    "Nie musisz kupować niczego konkretnego — to raczej mapa pomysłów. Kliknij w kafelek, a dowiesz się, co to jest, dlaczego mi się przyda i gdzie to kupić. Linki to tylko przykłady, wszystko „w tym duchu” będzie super. Najbardziej cieszą mnie rzeczy użytkowe — ubrania, dodatki i wszystko do yerby — bo od razu idą w ruch.",

  vintedBox: {
    title: "♻️ Vinted? Jak najbardziej!",
    text:
      "Ubrania i dodatki z drugiej ręki to świetny prezent — są unikalne i dużo tańsze. Wełniany krawat, który w sklepie kosztuje 130–200 zł, na Vinted da się znaleźć nawet za ok. 50 zł. Przy krawatach i szalikach rozmiar w ogóle nie ma znaczenia, a przy swetrach krój nie jest tak krytyczny jak przy spodniach czy koszuli. Wełna jest naturalnie odporna na bakterie i zapachy, więc z drugiej ręki to żaden problem.",
    best: "swetry, kardigany, golfy, kamizelki dzianinowe, krawaty, szaliki, kaszkiety, spinki vintage",
    except: "Wyjątek: skarpety — te tylko nowe 🙂",
  },

  sizes: [
    { label: "Swetry / kamizelki", value: "M (S–L też OK)" },
    { label: "Buty", value: "42" },
    { label: "Skarpety", value: "41–43" },
    { label: "Kaszkiet / czapka", value: "57" },
  ],

  CATEGORIES: [
    { id: "szafa", name: "Szafa i dodatki", emoji: "🧣" },
    { id: "yerba", name: "Yerba mate", emoji: "🧉", note: "Cokolwiek do yerby to zawsze dobry prezent — będę tego używał na co dzień. Nowa yerba do spróbowania, naczynko, bombilla, termos (fajnych termosów jeszcze nie mam) — wszystko super." },
    { id: "ksiazki", name: "Książki", emoji: "📚" },
    { id: "sport", name: "Kalistenika", emoji: "🤸" },
    { id: "dom", name: "Dom i biurko", emoji: "🕯️" },
  ],

  ITEMS: [
    // ---------------- SZAFA I DODATKI ----------------
    {
      id: "swetry",
      cat: "szafa",
      vinted: "sweter wełniany męski",
      emoji: "🧶",
      title: "Swetry, kardigany, golfy",
      teaser: "Ze swetrem ciężko nie trafić. Najbardziej: troyer i biały golf.",
      favorite: true,
      why:
        "Sweter to taka rzecz, z którą ciężko nie trafić. Daje naprawdę dużo możliwości, łatwo go łączyć z resztą szafy, a krój nie ma tu aż takiego znaczenia jak przy spodniach czy koszuli. Najbardziej chyba troyer — takiego jeszcze w ogóle nie mam. Bardzo przydałby mi się też biały golf, którego też nie mam. Ale niekoniecznie — każdy fajny sweter z wełny czy merino to już w ogóle super. Na Vinted jest ich mnóstwo.",
      what:
        "Klasyczne dzianiny z naturalnej wełny: sweter z okrągłym dekoltem albo w serek, rozpinany kardigan, golf. Do koszuli, pod marynarkę albo po prostu na co dzień.",
      tips: [
        "Rozmiar: zazwyczaj <b>M</b>, ale S i L też często pasują — mam swetry od S do L, więc nie trzeba się tego ściśle trzymać.",
        "Skład: <b>wełna</b> (merino, lambswool, shetland), kaszmir albo ich mieszanki. Unikaj akrylu.",
        "<b>Troyer</b> = sweter ze stójką i krótkim zamkiem pod szyją. Takiego jeszcze nie mam!",
        "<b>Biały (kremowy) golf</b> — też nie mam, bardzo by się przydał.",
      ],
      links: [
        { label: "Vinted — troyer wełniany", url: "https://www.vinted.pl/catalog?search_text=troyer%20we%C5%82niany%20m%C4%99ski" },
        { label: "Vinted — biały golf wełniany", url: "https://www.vinted.pl/catalog?search_text=golf%20we%C5%82niany%20bia%C5%82y%20m%C4%99ski" },
        { label: "Reserved — troyer z wełny merino", url: "https://www.reserved.com/pl/pl/sweter-z-welny-merino-865ks-88x", note: "ok. 240 zł" },
        { label: "Miler Menswear — bordowy troyer z merino", url: "https://milermenswear.com/produkt/bordowy-sweter-meski-typu-troyer-z-welny-merino", note: "ok. 499 zł" },
        { label: "Hawes & Curtis — kremowy golf z wełny jagnięcej", url: "https://www.hawesandcurtis.co.uk/cream-roll-neck-jumper-jwpwj023-h68", note: "ok. 410 zł" },
        { label: "Vinted — kardigan wełniany", url: "https://www.vinted.pl/catalog?search_text=kardigan%20we%C5%82niany%20m%C4%99ski" },
        { label: "Vinted — golf wełniany", url: "https://www.vinted.pl/catalog?search_text=golf%20we%C5%82niany%20m%C4%99ski" },
      ],
    },
    {
      id: "kamizelka",
      cat: "szafa",
      vinted: "kamizelka dzianinowa męska",
      emoji: "🧥",
      title: "Kamizelka dzianinowa",
      teaser: "Sweter bez rękawów — coś świetnego.",
      why: "Kamizelka dzianinowa to coś świetnego. Inne kamizelki też bardzo chętnie.",
      what:
        "Dziergana kamizelka (sweter bez rękawów, ang. <i>sweater vest</i>) zakładana na koszulę. Dodaje warstwę i ciepła, a wygląda klasycznie.",
      tips: [
        "Rozmiar: zazwyczaj <b>M</b>, ale S i L też są OK.",
        "Najlepiej wełniana.",
        "Inne kamizelki też są mile widziane — np. tweedowe.",
      ],
      links: [
        { label: "Vinted — kamizelka tweedowa", url: "https://www.vinted.pl/catalog?search_text=kamizelka%20tweedowa%20m%C4%99ska" },
      ],
    },
    {
      id: "prawidla",
      cat: "szafa",
      emoji: "👞",
      title: "Prawidła cedrowe do butów",
      teaser: "Tego nigdy za mało — zawsze sprawdzony prezent.",
      price: "ok. 80–100 zł",
      favorite: true,
      why:
        "Mam tylko jedne prawidła, a par butów więcej. Prawidła to coś, czego nigdy nie ma się za dużo — każda para skórzanych butów powinna mieć swoje.",
      what:
        "Drewniane wkładki wkładane do butów po zdjęciu. Trzymają kształt buta, nie pozwalają skórze się marszczyć na zgięciu, a drewno cedrowe wyciąga wilgoć i ładnie pachnie. Dzięki nim buty żyją dużo dłużej.",
      tips: [
        "Rozmiar: <b>42</b> (często sprzedawane jako 42/43 albo 41–42 — wybierz przedział z 42).",
        "Koniecznie <b>cedrowe</b>, nie plastikowe ani bukowe.",
        "Najlepiej z dzielonym przodem i sprężyną (jak na zdjęciach w sklepach poniżej).",
      ],
      links: [
        { label: "EM Men's Accessories — cedrowe", url: "https://www.akcesoriameskie.pl/pl/p/Prawidla-cedrowe-do-butow-EM-Rozmiar-4647-/14873", note: "ok. 80 zł · w sklepie zmień rozmiar na 42" },
        { label: "Coccine — prawidła cedrowe pełne", url: "https://coccine-shop.eu/pl/wizytowe/562-4899-prawidla-cedrowe-pelne-5902367982744.html", note: "ok. 90 zł" },
        { label: "Lancerto — drewniane prawidła", url: "https://www.lancerto.com/pl/drewniane-prawidlo-do-butow-npr131222000001.html", note: "ok. 100 zł" },
        { label: "Oscar Jacobson — cedar shoe tree", url: "https://www.oscarjacobson.com/en-eu/cedar-wood-shoe-tree-93083244-brown-532", note: "ok. 29 €" },
      ],
    },
    {
      id: "krawat",
      vinted: "krawat wełniany",
      cat: "szafa",
      emoji: "👔",
      title: "Krawat wełniany",
      teaser: "Krawat jest super — a brakuje mi wełnianych, dzianinowych, mniej formalnych.",
      price: "ok. 130–200 zł · Vinted od ~50 zł",
      why:
        "Krawaty jedwabne, takie „garniturowe”, już mam. Brakuje mi krawatów wełnianych, dzianinowych — mniej formalnych, do marynarki, swetra czy koszuli flanelowej. Do krawata zawsze znajdzie się jakieś dopasowanie.",
      what:
        "Krawat z wełny (albo z dzianiny — tzw. knit tie, z płaskim końcem) wygląda swobodniej i cieplej niż jedwabny. Ma matową fakturę, świetnie pasuje do tweedu, flaneli i jesienno-zimowych zestawów.",
      tips: [
        "Szukaj w składzie: <b>wełna, kaszmir, tweed</b> albo dzianina (knit).",
        "Ciepłe, ziemiste kolory sprawdzają się najlepiej: butelkowa zieleń, brąz, bordo, granat.",
        "Raczej jednolity albo z subtelnym wzorem niż krzykliwy.",
        "Śmiało z Vinted — rozmiar nie gra roli, a ceny są dużo niższe.",
      ],
      links: [
        { label: "Republic of Ties — krawat knit bordowy (100% wełna)", url: "https://republicofties.com/pl/p/Krawat-knit-jednolity-bordowy-2/170", note: "ok. 139 zł" },
        { label: "Republic of Ties — cały sklep", url: "https://republicofties.com/pl/", note: "polska marka, dużo krawatów wełnianych" },
      ],
    },
    {
      id: "szalik",
      vinted: "szalik wełniany",
      cat: "szafa",
      emoji: "🧣",
      title: "Szalik wełniany",
      teaser: "Zawsze fajny — mam tylko jeden (jasnoszary), więc inny kolor bardzo się przyda.",
      price: "ok. 120–250 zł",
      why:
        "Mam w tej chwili tylko jeden szalik — jasnoszary. Drugi, w innym kolorze, pozwoli dopasować go do innego płaszcza czy kurtki i zestawu.",
      what:
        "Klasyczny, ciepły szalik z naturalnej wełny — merino, wełna jagnięca albo z domieszką kaszmiru. Taki, który nie gryzie, nie elektryzuje się i wytrzyma lata.",
      tips: [
        "Skład: <b>100% wełna</b> (merino / jagnięca) albo wełna z kaszmirem. Bez akrylu i poliestru.",
        "<b>Kolor inny niż jasnoszary</b> — np. brąz, karmel, granat, butelkowa zieleń, bordo.",
        "Gładki albo w spokojną kratę/jodełkę.",
      ],
      links: [
        { label: "Medicine — szalik z wełny merino, brązowy", url: "https://wearmedicine.com/p/szalik-meski-z-welny-merino-brazowy-rw26-sam702-1057243", note: "ok. 150 zł" },
        { label: "Ander — szal Coco, merino, karmelowy", url: "https://ander.pl/products/szal-meski-coco-100-welny-merino-karmelowy" },
        { label: "AGBO — granatowy, merino", url: "https://www.agbo.com.pl/pl/products/szalik-zimowy-meski-granatowy-100-welniana-merino-brayan-12994.html", note: "ok. 142 zł" },
        { label: "Tartan i Wełna — wełna jagnięca, krata Highland Olive", url: "https://tartaniwelna.pl/products/szalik-z-welny-jagniecej-w-kratke-highland-olive", note: "ok. 199 zł" },
        { label: "Tartan i Wełna — beżowo-granatowa krata, merino", url: "https://tartaniwelna.pl/products/bezowo-granatowy-szalik-z-welny-merino-w-kratke" },
      ],
    },
    {
      id: "skarpety",
      cat: "szafa",
      emoji: "🧦",
      title: "Wełniane skarpety",
      teaser: "Nawet zwykłe skarpety mogą być świetnym prezentem — jeśli są z wełny.",
      price: "ok. 35 zł / para",
      favorite: true,
      why:
        "Wełniane skarpety to coś świetnego — ciepłe, nie śmierdzą, dobrze się noszą do butów skórzanych. Chcę po prostu normalne, codzienne skarpety, tylko z wełny.",
      what:
        "Zwykłe skarpety do butów, ale z wełny merino zamiast bawełny/poliestru. Merino reguluje temperaturę i odprowadza wilgoć.",
      tips: [
        "Kolor: <b>jednolite czarne albo ciemnobrązowe</b>.",
        "<b>Nie grube</b> — takie normalne, do butów, nie trekkingowe ani „do spania”.",
        "Rozmiar: <b>41–43</b>.",
        "Skład: jak najwięcej wełny (merino), trochę poliamidu/elastanu jest OK.",
        "Te akurat <b>nowe</b>, nie z Vinted 🙂",
      ],
      links: [
        { label: "Steven — bezuciskowe z wełny merino", url: "https://steven.pl/pl/mezczyzna-skarpety-jednokolorowe/7946-14226-meskie-skarpety-bezuciskowe-z-welny-merino.html", note: "ok. 34 zł · jest brązowy" },
        { label: "Ander — skarpetki z wełną merino, zestaw 3 par", url: "https://ander.pl/products/skarpetki-z-welna-merino-calze-zestaw-3-par" },
        { label: "My Basic — skarpetki z wełny merino", url: "https://mybasic.pl/p/ciemnoniebieskie-skarpetki-z-welny-merino-unisex-do539m6", note: "sprawdź czarne / brązowe w tym samym modelu" },
      ],
    },
    {
      id: "opaska",
      cat: "szafa",
      emoji: "🎩",
      title: "Opaska na rękaw",
      teaser: "Mały, klasyczny gadżet — trzyma rękawy koszuli na właściwej długości.",
      price: "ok. 50–80 zł",
      why: "Chciałbym mieć taką opaskę — praktyczna i ma fajny, staroświecki klimat.",
      what:
        "Elastyczna opaska (ang. <i>sleeve garter</i>) zakładana na ramię, nad łokciem. Podciąga i trzyma rękaw koszuli, żeby mankiet był na idealnej długości albo żeby nie przeszkadzał przy pracy.",
      tips: ["Kolor dowolny — ważne, żeby to była opaska na rękaw (na tej samej stronie są też szelki, to co innego)."],
      links: [
        { label: "EM Men's Accessories — opaski na rękaw i szelki", url: "https://www.akcesoriameskie.pl/pl/c/Szelki/68", note: "cała kategoria — wybierz opaskę w dowolnym kolorze" },
        { label: "Przykład — opaska granatowa w bordowo-białe paski", url: "https://www.akcesoriameskie.pl/pl/p/Opaska-na-rekaw-granatowa-w-bordowo-biale-paski-EM/22367", note: "niekoniecznie ten kolor" },
      ],
    },

    {
      id: "szelki",
      vinted: "szelki na guziki",
      cat: "szafa",
      emoji: "🎗️",
      title: "Szelki na guziki",
      teaser: "Klasyczne szelki — tylko na guziki, nie na żabki!",
      why: "Zapomniałem o nich na początku, a bardzo bym chciał. Ale ważne: tylko na guziki — wszystko, tylko nie na żabki.",
      what:
        "Szelki trzymają spodnie zamiast paska. Klasyczne szelki przypina się do guzików przyszytych od wewnątrz w pasie spodni (na końcach mają skórzane pętelki). „Żabki” to metalowe klipsy zaciskane na spodniach — tych nie chcę.",
      tips: [
        "<b>Koniecznie na guziki</b> (skórzane pętelki na końcach), <b>NIE na klipsy / żabki</b>.",
        "W sklepie poniżej są i szelki, i opaski na rękaw — sprawdź zakończenia w opisie.",
      ],
      links: [
        { label: "EM Men's Accessories — szelki", url: "https://www.akcesoriameskie.pl/pl/c/Szelki/68" },
        { label: "Vinted — szelki na guziki", url: "https://www.vinted.pl/catalog?search_text=szelki%20na%20guziki" },
      ],
    },
    {
      id: "spinki",
      cat: "szafa",
      vinted: "spinki do mankietów vintage",
      emoji: "💎",
      title: "Spinki do koszuli vintage",
      teaser: "Stare spinki do mankietów mają swój urok.",
      why: "Spinki do koszuli — najlepiej vintage.",
      what:
        "Spinki do mankietów zakłada się zamiast guzików w koszulach z mankietem na spinki. Starsze egzemplarze często są ciekawsze niż nowe, a kosztują niewiele.",
      tips: ["Szukaj na Vinted, Allegro albo na pchlich targach."],
      links: [],
    },
    {
      id: "kaszkiet",
      cat: "szafa",
      vinted: "kaszkiet wełniany",
      emoji: "🧢",
      title: "Kaszkiet wełniany",
      teaser: "Klasyczna płaska czapka z daszkiem — z wełny albo tweedu.",
      why: "Wełniany kaszkiet — świetna rzecz, też do znalezienia na Vinted.",
      what:
        "Kaszkiet (ang. <i>flat cap</i> albo <i>newsboy</i>) to płaska czapka z małym daszkiem. Najładniejsze są z tweedu albo innej grubej wełny.",
      tips: ["Rozmiar: <b>57</b> (obwód głowy w cm).", "Skład: <b>wełna / tweed</b> (np. Harris Tweed)."],
      links: [
        { label: "Kaszkiet.pl — newsboy, brązowa jodełka, Harris Tweed", url: "https://sklep.kaszkiet.pl/newsboy-96/newsboy-w-brazowa-jodelke-br-100-harris-tweed-522", note: "ok. 189 zł" },
        { label: "Reserved — wełniany kaszkiet", url: "https://www.reserved.com/pl/pl/welniany-kaszkiet-105fe-90m", note: "ok. 100 zł" },
        { label: "Gutteridge — kaszkiet wełna z kaszmirem, krata", url: "https://www.gutteridge.com/en_PL/checked-wool-cashmere-flat-cap-by-lanificio-di-pray/CL0159UOGX16.html", note: "ok. 49 €" },
      ],
    },

    {
      id: "termo",
      cat: "szafa",
      emoji: "🌡️",
      title: "Bielizna termiczna z wełny merino",
      teaser: "Zestaw: koszulka z długim rękawem + kalesony.",
      why: "Bielizna termiczna z wełny merino — najlepiej cały zestaw.",
      what:
        "Cienka, dopasowana warstwa zakładana pod ubranie w zimne dni. Merino grzeje, odprowadza wilgoć i nie przechodzi zapachem, więc można ją nosić cały dzień.",
      tips: [
        "<b>Zestaw</b>: góra z długim rękawem + kalesony / legginsy.",
        "Skład: <b>100% wełna merino</b> (albo prawie — z odrobiną elastanu).",
        "Rozmiar: <b>M</b>.",
        "Ta rzecz akurat nowa, nie z Vinted 🙂",
      ],
      links: [
        { label: "Sportano — komplet Woolcano, 100% merino", url: "https://sportano.pl/p/489068/komplet-bielizny-termoaktywnej-meskiej-woolcano-merino-100-set0540-granatowy", note: "ok. 280 zł za komplet" },
        { label: "Woolona — koszulka termoaktywna z merino", url: "https://www.woolona.pl/products/meska-bielizna-termoaktywna-z-welny-merino", note: "ok. 160 zł" },
        { label: "Woolona — kalesony 100% merino", url: "https://www.woolona.pl/products/kalesony-meskie-100-z-welny-merino", note: "ok. 160 zł" },
        { label: "Icebreaker 200 Oasis — top z długim rękawem", url: "https://eu.icebreaker.com/pl-pl/products/top-termiczny-z-we_ny-merino-200-oasis-z-d_ugim-r_kawem-i-okr_g_ym-dekoltem-ib104365013" },
        { label: "Icebreaker 200 Oasis — legginsy", url: "https://eu.icebreaker.com/pl-pl/products/leginsy-termiczne-200-oasis-z-we_ny-merino-ib104369401" },
      ],
    },
    {
      id: "rekawiczki",
      cat: "szafa",
      emoji: "🧤",
      title: "Brązowe rękawiczki skórzane",
      teaser: "Z gładkiej skóry licowej, w brązie.",
      why: "Brązowe skórzane rękawiczki z gładkiej skóry licowej — takich mi brakuje.",
      what:
        "Klasyczne rękawiczki ze skóry licowej (gładkiej, nie zamszowej), najlepiej z ciepłą podszewką. Pasują do płaszcza i do kurtki.",
      tips: [
        "Kolor: <b>brązowy</b>. Skóra: <b>licowa</b> (gładka).",
        "Rozmiar: <b>M</b>.",
        "Wzór w stylu tych dwóch poniżej.",
      ],
      links: [
        { label: "James Hawk — Classic Gloves, brązowe, M", url: "https://jameshawk.pl/rekawiczki-skorzane-meskie/classic-gloves/?attribute_pa_rozmiar=m&attribute_pa_wersja-kolorystyczna=brazowy" },
        { label: "Vistula — brązowe rękawiczki", url: "https://vistula.pl/brazowe-rekawiczki-vistula-69040-1", note: "taki wzór" },
      ],
    },
    {
      id: "pasek",
      cat: "szafa",
      vinted: "pasek zamszowy beżowy",
      emoji: "🪢",
      title: "Pasek z beżowego zamszu",
      teaser: "Takiego paska mi brakuje.",
      why: "Zamszowy pasek, z beżowego zamszu — takiego paska mi brakuje.",
      what:
        "Pasek ze skóry zamszowej (matowej, „welurowej”) w jasnym, beżowym kolorze. Swobodniejszy niż gładki skórzany — świetny do chinosów, sztruksów i jeansów.",
      tips: ["Kolor: <b>beżowy</b> (piaskowy / jasny brąz), zamsz."],
      links: [
        { label: "Medicine — pasek zamszowy", url: "https://wearmedicine.com/p/pasek-meski-zamszowy-brazowy-rw26-pam701-1058288", note: "ten jest brązowy — sprawdź, czy jest wersja beżowa" },
        { label: "Mango — pasek zamszowy, 100% skóra", url: "https://shop.mango.com/pl/pl/p/mezczyzna/paski-i-szelki/paski/pasek-zamszowy-100-skora-bydleca/37067903/32/00" },
        { label: "Ralph Lauren — zamszowy pasek", url: "https://www.ralphlauren.pl/pl/zamszowy-pasek-wizytowy-3616854046407.html" },
      ],
    },
    {
      id: "poszetki",
      cat: "szafa",
      vinted: "poszetka",
      emoji: "🟥",
      title: "Poszetki",
      teaser: "Mała chusteczka do kieszonki marynarki — na Vinted jest ich mnóstwo.",
      why: "Poszetki są super — i na Vinted na pewno da się ich mnóstwo znaleźć.",
      what:
        "Poszetka to kawałek materiału (jedwab, len, wełna) wkładany do górnej kieszonki marynarki. Mały dodatek, który ożywia cały strój.",
      tips: [
        "Jedwab, len albo wełna — wzór dowolny.",
        "Nie musi pasować kolorem do krawata — lepiej, żeby się z nim uzupełniała, a nie była identyczna.",
      ],
      links: [
        { label: "Vistula — granatowa, jedwab", url: "https://vistula.pl/granatowa-poszetka-vistula-55752-1", note: "ok. 60 zł" },
        { label: "Wólczanka — zielona, jedwab", url: "https://wolczanka.pl/zielona-poszetka-wolczanka-67572-1", note: "ok. 100 zł" },
        { label: "EM Men's Accessories — lniana biała z czerwoną obwódką", url: "https://www.akcesoriameskie.pl/pl/p/Poszetka-lniana-biala-obszyta-recznie-z-jasno-czerwona-obwodka-EM-8/14486", note: "ok. 40 zł" },
        { label: "John Henric — terakota, paisley", url: "https://johnhenric.com/pl/terracotta-pocket-square-silk-paisley-a03619" },
      ],
    },
    {
      id: "saszetka",
      cat: "szafa",
      vinted: "kopertówka skórzana męska",
      emoji: "👝",
      title: "Skórzana saszetka / kopertówka",
      teaser: "Coś w tym stylu — nowa jest droga, ale z Vinted byłoby super.",
      why: "Skórzana saszetka byłaby super. Chodzi o coś takiego jak w linku poniżej — to jest drogie, ale gdyby na Vinted znaleźć coś w tym stylu, to też super.",
      what:
        "Płaska skórzana torebka-koperta (ang. <i>clutch</i>, <i>pouch</i>) na drobiazgi: telefon, dokumenty, ładowarkę. Nosi się ją w ręce albo w większej torbie.",
      tips: ["Skóra naturalna, brąz albo koniak. Używana, z patyną — jak najbardziej."],
      links: [
        { label: "Time Resistance — skórzana kopertówka Ulysses (wzór)", url: "https://timeresistance.pl/products/skorzana-kopertowka-ulysses?variant=45455050735791", note: "drogo — to tylko przykład stylu" },
      ],
    },

    // ---------------- YERBA MATE ----------------
    {
      id: "matero-palo-santo",
      cat: "yerba",
      emoji: "🪵",
      title: "Matero z palo santo (120 ml)",
      teaser: "Naczynie do yerby z pachnącego drewna palo santo.",
      why: "Mam ochotę na matero z palo santo — w małej pojemności, ok. 120 ml.",
      what:
        "Matero (albo „mate”) to naczynie, w którym parzy się yerbę i z którego pije się ją przez bombillę. Palo santo („święte drewno”) to aromatyczne drewno z Ameryki Południowej — matero z niego lekko pachnie i nadaje naparowi delikatny, żywiczny posmak.",
      tips: [
        "Pojemność: <b>ok. 120 ml</b>.",
        "Najlepiej szukać w sklepach z akcesoriami do yerby (np. Don Sorbero).",
      ],
      links: [
        { label: "Don Sorbero — szukaj „palo santo”", url: "https://donsorbero.com/?s=palo+santo&post_type=product" },
      ],
    },
    {
      id: "matero-tykwa",
      cat: "yerba",
      emoji: "🧉",
      title: "Matero z tykwy — jak najmniejsze",
      teaser: "Tradycyjne naczynie z wysuszonej tykwy. Im mniejsze, tym lepiej.",
      why: "Chcę klasyczne matero z tykwy — i to możliwie małe.",
      what:
        "Najbardziej tradycyjne matero: wysuszona, wydrążona tykwa (calabaza), często obszyta skórą lub z metalowym okuciem. Tak pije się yerbę w Argentynie, Urugwaju i Paragwaju.",
      tips: [
        "Szukaj <b>najmniejszej pojemności</b>, jaką znajdziesz.",
        "Tykwa wymaga „zakurowania” (przygotowania) przed pierwszym użyciem — to normalne.",
      ],
      links: [
        { label: "Don Sorbero — szukaj „tykwa”", url: "https://donsorbero.com/?s=tykwa&post_type=product" },
      ],
    },
    {
      id: "termos-terere",
      cat: "yerba",
      emoji: "🧊",
      title: "Termos 2,5 L do tereré",
      teaser: "Duży termos do zimnej yerby — na lato i na wyjazdy.",
      why: "Do zimnych napojów, czyli tereré — yerby parzonej zimną wodą albo sokiem.",
      what:
        "Tereré to paragwajski sposób picia yerby na zimno. Potrzebny jest do tego duży termos, który trzyma lód i zimną wodę przez cały dzień.",
      tips: ["Np. Termolar 2,5 L w kolorze <b>Dark Red</b>."],
      links: [
        { label: "Don Sorbero — Termolar 2,5 L Dark Red", url: "https://donsorbero.com/sklep/akcesoria-do-yerba-mate/termosy/termos-do-terere-termolar-25l-dark-red" },
      ],
    },
    {
      id: "termos-1l",
      cat: "yerba",
      emoji: "♨️",
      title: "Termos do yerby 1 L",
      teaser: "Termos z dzióbkiem do precyzyjnego zalewania yerby.",
      why: "Termos 1 L do zwykłej, ciepłej yerby — żeby zabrać ją ze sobą. Fajnego termosu jeszcze nie mam.",
      what:
        "Termos do yerby ma specjalny dzióbek, który pozwala nalewać wodę cienkim strumieniem, dokładnie w jedno miejsce w matero.",
      tips: ["Np. Rockland 1 L."],
      links: [
        { label: "Don Sorbero — Termos Rockland 1 L", url: "https://donsorbero.com/sklep/akcesoria-do-yerba-mate/termosy/termos-rockland-1l" },
      ],
    },
    {
      id: "yerba",
      cat: "yerba",
      emoji: "🌿",
      title: "Yerba mate",
      teaser: "Paczka yerby — od producenta z Ameryki Południowej.",
      why: "Yerba zawsze się przyda. Ważne: od producenta z Ameryki Południowej, a nie przepakowywana w Polsce.",
      what:
        "Suszone liście ostrokrzewu paragwajskiego. Wiele „polskich” marek kupuje susz hurtowo i przepakowuje go tutaj — wolę oryginalną yerbę zapakowaną u producenta w Argentynie, Paragwaju, Urugwaju lub Brazylii.",
      tips: [
        "Na opakowaniu sprawdź kraj produkcji i pakowania.",
        "Przykładowe marki z Ameryki Płd.: Rosamonte, Taragüi, Playadito, Kraus (Argentyna), Pajarito, Selecta (Paragwaj), Canarias (Urugwaj).",
      ],
      links: [
        { label: "Don Sorbero — yerba mate", url: "https://donsorbero.com/?s=yerba+mate&post_type=product" },
      ],
    },
    {
      id: "bombilla",
      cat: "yerba",
      emoji: "🥢",
      title: "Fajna bombilla",
      teaser: "Metalowa słomka z sitkiem do picia yerby.",
      why: "Jakaś fajna, porządna bombilla.",
      what:
        "Bombilla to metalowa „słomka” zakończona sitkiem, przez którą pije się yerbę prosto z matero. Dobra bombilla nie przepuszcza fusów i łatwo się czyści.",
      tips: ["Najlepiej ze stali nierdzewnej albo alpaki (nowe srebro)."],
      links: [
        { label: "Don Sorbero — szukaj „bombilla”", url: "https://donsorbero.com/?s=bombilla&post_type=product" },
      ],
    },

    // ---------------- KSIĄŻKI ----------------
    {
      id: "ksiazki",
      cat: "ksiazki",
      goodreads: { user: "150720742.Kuba", shelf: "wishlist" }, // lista ładowana na żywo z Goodreads
      emoji: "📖",
      title: "Książki z mojej listy",
      teaser: "Mam bardzo dużo książek, a bardzo mało czasu 😅 — ale kilka chętnie bym miał.",
      why: "Z książkami jest u mnie trochę problem: mam ich bardzo dużo, a czasu bardzo mało 😅 Więc nowa książka pewnie dłużej poczeka na półce na swoją kolej. Ale są takie, które chciałbym mieć — i są na liście poniżej. Używane są w zupełności OK, wolę więcej za mniej :)",
      what: "Prowadzę listę na Goodreads — poniżej widać ją na bieżąco. Przy każdej książce są linki do szukania używanego egzemplarza.",
      tips: [
        "Używane z antykwariatu czy Vinted / OLX / Allegro — jak najbardziej.",
        "Lista poniżej aktualizuje się sama — to, co dodam na Goodreads, od razu pojawia się tutaj.",
      ],
      links: [
        { label: "Moja lista na Goodreads", note: "dla osób z kontem na Goodreads", url: "https://www.goodreads.com/review/list/150720742-kuba?shelf=wishlist" },
      ],
    },

    // ---------------- KALISTENIKA ----------------
    {
      id: "paraletki",
      cat: "sport",
      emoji: "🤸",
      title: "Paraletki",
      teaser: "Małe poręcze do ćwiczeń z masą ciała.",
      why: "Do treningu kalisteniki w domu.",
      what:
        "Paraletki (parallettes) to niskie, stabilne poręcze stawiane na podłodze. Służą do pompek, L-sitów, stania na rękach i wielu innych ćwiczeń z masą własnego ciała.",
      tips: ["Drewniane albo stalowe — ważne, żeby były stabilne i się nie przesuwały."],
      links: [],
    },
    {
      id: "ringi",
      cat: "sport",
      emoji: "⭕",
      title: "Ringi gimnastyczne",
      teaser: "Kółka do zawieszenia — do podciągania, dipów i nie tylko.",
      why: "Do treningu kalisteniki.",
      what:
        "Ringi to gimnastyczne kółka zawieszone na regulowanych pasach. Zawiesza się je na drążku albo gałęzi i robi na nich podciągnięcia, dipy, wiosłowanie, muscle-upy.",
      tips: ["Najlepiej <b>drewniane</b> (lepszy chwyt niż plastikowe), z długimi pasami i klamrami do regulacji."],
      links: [],
    },

    // ---------------- DOM I BIURKO ----------------
    {
      id: "szlafrok",
      cat: "dom",
      emoji: "🛁",
      title: "Szlafrok",
      teaser: "Porządny, ciepły szlafrok do domu.",
      why: "Szlafrok — przydałby mi się porządny.",
      what: "Klasyczny szlafrok z paskiem — bawełniany (frotte, wafel) albo flanelowy, do zarzucenia rano czy po prysznicu.",
      tips: ["Rozmiar: <b>M</b>.", "Naturalny materiał: bawełna, flanela."],
      links: [
        { label: "Spod Igły i Nitki — bawełniany, wafel, burgundowy", url: "https://www.spodiglyinitki.pl/pl/p/Szlafrok-Bawelniany-z-Biala-Biza-Wafel-Burgundowy/35943", note: "ok. 140 zł · polska marka" },
        { label: "Spod Igły i Nitki — frotte, beżowy w paski", url: "https://www.spodiglyinitki.pl/pl/p/Bawelniany-Szlafrok-Frotte-LINE-Bezowy-w-Paski/35931", note: "ok. 270 zł" },
        { label: "Reserved — szlafrok z paskiem", url: "https://www.reserved.com/pl/pl/szlafrok-z-paskiem-122je-59x", note: "ok. 170 zł" },
        { label: "Soft Cotton — flanelowy szlafrok Xavier", url: "https://www.softcotton.pl/p/meski-flanelowy-szlafrok-xavier", note: "ok. 330 zł" },
      ],
    },
    {
      id: "kapcie",
      cat: "dom",
      emoji: "🥿",
      title: "Porządne kapcie",
      teaser: "W kapciach chodzi się codziennie — porządne to super prezent.",
      price: "ok. 75–220 zł",
      why: "Jakieś porządne kapcie to też super prezent — w końcu nosi się je codziennie, kilka godzin dziennie.",
      what:
        "Domowe obuwie, ale porządne: ze skóry (zamszowej albo licowej) lub z wełny, z dobrą podeszwą, które trzyma stopę i nie ślizga się po podłodze. Zamiast starych klapek basenowych.",
      tips: [
        "Rozmiar: <b>42</b>.",
        "Skóra zamszowa / licowa albo wełna; wkładka z wełny jest bardzo ciepła.",
        "Spokojne kolory: ciemny brąz, granat, beż — albo krata.",
        "Ma trzymać się stopy i mieć podeszwę, która nie ślizga się po podłodze.",
      ],
      links: [
        { label: "Panszew — kapcie skórzane z wełną (Alpinline, nubuk)", url: "https://panszew.pl/kapcie/562-4481-cieple-kapcie-meskie-skorzane-alpinline-taupe-nubuk-z-welna-naturalna.html", note: "ok. 80 zł · polska marka · wybierz rozmiar 42" },
        { label: "Panszew — kapcie skórzane, najwyższa jakość", url: "https://panszew.pl/kapcie/121-703-kapcie-meskie-skorzane-najwyzsza-jakosc-panszew.html", note: "ok. 75 zł · wybierz rozmiar 42" },
        { label: "Vanuba — kapcie skórzane Awassi, brąz", url: "https://vanuba.com/produkt/kapcie-skorzane-meskie-awassi-braz/1732", note: "ok. 190–215 zł · zamsz z wełną" },
        { label: "Vanuba — kapcie Newcastle, oliwkowa krata", url: "https://vanuba.com/produkt/kapcie-skorzane-meskie-newcastle-oliwka-krata/1822" },
        { label: "Woolville — kapcie z owczej wełny, czarne", url: "https://www.woolville.pl/kapcie-z-owczej-welny-czarny_z12353/", note: "ok. 130 zł" },
        { label: "Bexley — zamszowe, granatowe, z wełną", url: "https://www.bexley.com/slippers-wool-lining-navy-suede-01514016.html", note: "ok. 79 €" },
      ],
    },
    {
      id: "podkladka",
      cat: "dom",
      emoji: "🖱️",
      title: "Duża podkładka na biurko",
      teaser: "Pod myszkę i klawiaturę — im większa, tym lepsza :)",
      favorite: true,
      why:
        "Podkładka na biurko to zawsze super prezent — i to jak największa. Jedną mam na oku od jakiegoś czasu (link poniżej), ale jeśli ktoś wybierze inny wzór i stwierdzi, że pasuje do mnie, to prezent jest tym lepszy — bo się go nie spodziewałem!",
      what:
        "Duża mata z materiału, która przykrywa sporą część biurka: mieści się na niej i myszka, i klawiatura. Biurko wygląda porządniej, a ręce leżą na miękkim zamiast na zimnym blacie.",
      tips: [
        "<b>Jak największa</b> — rozmiary typu XXL / „dywan” / ok. 90×40 cm i więcej.",
        "Wzór dowolny — śmiało wybierz coś, co Twoim zdaniem do mnie pasuje.",
      ],
      links: [
        { label: "Krux — Space Max Carpet (ta, którą mam na oku)", url: "https://krux.tech/product/space-max-carpet-dywan/" },
      ],
    },
    {
      id: "swiece",
      cat: "dom",
      emoji: "🕯️",
      title: "Świece zapachowe",
      teaser: "Klimat na wieczór.",
      favorite: true,
      why: "Świece zapachowe zawsze się przydadzą.",
      what: "Zwykłe świece zapachowe do domu.",
      tips: ["Najlepiej sojowe albo z wosku pszczelego — palą się czyściej."],
      links: [],
    },
    {
      id: "nawilzacz",
      cat: "dom",
      emoji: "💧",
      title: "Mały nawilżacz powietrza na biurko",
      teaser: "Żeby zimą przy biurku nie było tak sucho.",
      why: "Przy biurku zimą powietrze jest bardzo suche — mały nawilżacz by się przydał.",
      what: "Kompaktowy nawilżacz (zwykle ultradźwiękowy), który stoi na biurku obok komputera.",
      tips: ["Mały, cichy, najlepiej zasilany z USB."],
      links: [],
    },
  ],
};
