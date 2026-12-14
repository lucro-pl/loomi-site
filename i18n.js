/* LOOMI site translations: EN (original), PL, DE, FR, ES.
   Text on the page stays in English in index.html; this file swaps it to the chosen language.
   To fix a translation, edit the text after the colon for that language. */
(function () {
  var LANGS = ['en', 'pl', 'de', 'fr', 'es'];
  var NAMES = { en: 'EN', pl: 'PL', de: 'DE', fr: 'FR', es: 'ES' };

  var T = {
    pl: {
      'Products': 'Produkty',
      'Where to buy': 'Gdzie kupić',
      'Become a distributor': 'Zostań dystrybutorem',
      'Light. Simple. Perfect.': 'Światło. Prostota. Perfekcja.',
      'Made for nail professionals': 'Stworzone dla profesjonalistów stylizacji paznokci',
      'LOOMI creates equipment and everyday essentials for manicure and pedicure studios: desk lighting, UV/LED curing lamps, lint-free wipes and more on the way.': 'LOOMI tworzy sprzęt i codzienne akcesoria dla salonów manicure i pedicure: oświetlenie stanowiska, lampy UV/LED do utwardzania, bezpyłowe waciki, a wkrótce kolejne produkty.',
      'Find a shop': 'Znajdź sklep',
      'Our range': 'Nasza oferta',
      'Available from our distributors and partner shops in many countries. New products are on the way.': 'Dostępne u naszych dystrybutorów i w sklepach partnerskich w wielu krajach. Nowe produkty są już w drodze.',
      'Colours': 'Kolory',
      'White': 'Biały',
      'Black': 'Czarny',
      'HALO LED light': 'Lampa HALO LED',
      'LOOMI HALO LED LIGHT is an LED light bulb with a standard E27 screw base, designed specifically for photo and video content creation. It provides soft, diffused and flicker-free light that evenly illuminates the workspace, helping to reduce harsh shadows and unwanted glare. Its specially designed bulb housing creates a softbox-like lighting effect, delivering soft, flattering and even illumination that makes hands, nails and products look great on camera.': 'LOOMI HALO LED LIGHT to żarówka LED ze standardowym gwintem E27, zaprojektowana specjalnie do tworzenia zdjęć i filmów. Daje miękkie, rozproszone światło bez migotania, które równomiernie oświetla stanowisko pracy i ogranicza ostre cienie oraz niechciane odblaski. Specjalnie zaprojektowana obudowa działa jak softbox: światło jest miękkie, korzystne i równomierne, dzięki czemu dłonie, paznokcie i produkty świetnie wyglądają na zdjęciach i filmach.',
      'Sol UV/LED lamp': 'Lampa UV/LED Sol',
      'LOOMI SOL is a professional UV/LED nail lamp for curing all types of light-curing materials. 48 evenly distributed diodes (365 + 405 nm) with a maximum power of 80 W cure all five nails at once. The inside of the lamp is fully mirrored, so the light is reflected evenly and there are no dead zones. Four timer modes – 10, 30 and 60 s plus a 90 s Low Heat Mode that gradually increases intensity for clients sensitive to heat – four power levels and a half-diode mode to reduce UV exposure. The LOOMI passive heat dissipation system keeps the 80 W output stable without a fan and without noise. A built-in motion sensor, a timer within the technician’s view and a spacious chamber for long nails, men’s manicure and pedicure. 2-year warranty.': 'LOOMI SOL to profesjonalna lampa UV/LED do utwardzania wszystkich rodzajów materiałów światłoutwardzalnych. 48 równomiernie rozmieszczonych diod (365 + 405 nm) o maksymalnej mocy 80 W utwardza wszystkie pięć paznokci jednocześnie. Wnętrze lampy jest w całości lustrzane, więc światło odbija się równomiernie i nie ma martwych stref. Cztery tryby timera – 10, 30 i 60 s oraz 90 s w trybie Low Heat, który stopniowo zwiększa moc dla klientek wrażliwych na ciepło – cztery poziomy mocy i tryb połowy diod ograniczający ekspozycję na UV. Pasywny system odprowadzania ciepła LOOMI utrzymuje stabilną moc 80 W bez wentylatora i bez hałasu. Wbudowany czujnik ruchu, timer w polu widzenia stylistki i przestronna komora na długie paznokcie, manicure męski i pedicure. 2 lata gwarancji.',
      'Versions': 'Wersje',
      'Mains powered': 'Przewodowa',
      'With battery': 'Z akumulatorem',
      'Lint-free nail wipes': 'Bezpyłowe waciki do paznokci',
      'LOOMI Nail Wipes are professional lint-free wipes for preparing and cleansing nails during manicure treatments. Made from durable, textured material, they effectively remove impurities, product residue and the gel dispersion layer without leaving lint or fibers on the nail surface. Compact roll packaging – wipes are perforated for easy tear-off.': 'LOOMI Nail Wipes to profesjonalne bezpyłowe waciki do przygotowania i oczyszczania paznokci podczas zabiegów manicure. Wykonane z wytrzymałego, teksturowanego materiału skutecznie usuwają zanieczyszczenia, resztki produktów i warstwę dyspersyjną żelu, nie pozostawiając włókien na płytce paznokcia. Kompaktowe opakowanie w rolce – waciki są perforowane, więc łatwo je oderwać.',
      '500 pcs per roll': '500 szt. w rolce',
      'Where to buy LOOMI': 'Gdzie kupić LOOMI',
      'Official distributors and online shops. Tap a pin or pick a shop from the list.': 'Oficjalni dystrybutorzy i sklepy internetowe. Kliknij pinezkę lub wybierz sklep z listy.',
      'shops in': 'sklepów w',
      'countries': 'krajach',
      'Loading map…': 'Ładowanie mapy…',
      'The map could not load. The list of shops still works.': 'Nie udało się załadować mapy. Lista sklepów nadal działa.',
      'Become a LOOMI distributor': 'Zostań dystrybutorem LOOMI',
      'We are looking for distributors, wholesalers and nail shops in every country. Write to us with your company name, country and a few words about your business, and we will get back to you with our offer.': 'Szukamy dystrybutorów, hurtowni i sklepów z produktami do paznokci w każdym kraju. Napisz do nas, podając nazwę firmy, kraj i kilka słów o swojej działalności, a odezwiemy się z naszą ofertą.',
      'Write to us': 'Napisz do nas',
      'Send an e-mail': 'Wyślij e-mail',
      'Copy address': 'Kopiuj adres',
      'Copied': 'Skopiowano',
      'Website': 'Strona',
      'All': 'Wszystkie',
      'LOOMI HALO LED light with its box': 'Lampa LOOMI HALO LED z opakowaniem',
      'Pinch or use Ctrl + scroll to zoom the map': 'Zsuń palce lub użyj Ctrl + scroll, aby przybliżyć mapę',
      'Control panel and timer in the technician’s view': 'Panel sterowania i timer w polu widzenia stylistki',
      'Passive cooling: stable curing with no fan and no noise': 'Pasywne chłodzenie: stabilna polimeryzacja bez wentylatora i bez hałasu',
      'A professional UV/LED nail lamp.': 'Profesjonalna lampa UV/LED do paznokci.',
      '48 diodes (365 + 405 nm), up to 80 W': '48 diod (365 + 405 nm), do 80 W',
      'Spacious chamber for long nails, men’s manicure and pedicure': 'Przestronna komora na długie paznokcie, manicure męski i pedicure',
      'Motion sensor and a timer in the technician’s view': 'Czujnik ruchu i timer w polu widzenia stylistki',
      'An LED bulb made for photo and video content.': 'Żarówka LED stworzona do zdjęć i filmów.',
      'Standard E27 screw base': 'Standardowy gwint E27',
      'Soft, diffused, flicker-free light': 'Miękkie, rozproszone światło bez migotania',
      'Softbox-like effect from a specially designed housing': 'Efekt softboxa dzięki specjalnie zaprojektowanej obudowie',
      'Fewer harsh shadows and less glare': 'Mniej ostrych cieni i odblasków',
      'Hands, nails and products look great on camera': 'Dłonie, paznokcie i produkty świetnie wyglądają w kadrze',
      'A professional lamp for all light-curing materials.': 'Profesjonalna lampa do wszystkich materiałów światłoutwardzalnych.',
      '48 diodes (365 + 405 nm), up to 80 W – cures all five nails at once': '48 diod (365 + 405 nm), do 80 W – utwardza wszystkie pięć paznokci naraz',
      'Fully mirrored inside: even light, no dead zones': 'Lustrzane wnętrze: równomierne światło, bez martwych stref',
      'Timer 10 / 30 / 60 s + 90 s Low Heat Mode for heat-sensitive clients': 'Timer 10 / 30 / 60 s + 90 s w trybie Low Heat dla klientek wrażliwych na ciepło',
      '4 power levels and a half-diode mode to reduce UV exposure': '4 poziomy mocy i tryb połowy diod ograniczający ekspozycję na UV',
      'Passive cooling: stable 80 W with no fan and no noise': 'Pasywne chłodzenie: stabilne 80 W bez wentylatora i bez hałasu',
      'Motion sensor, timer in the technician’s view, room for long nails, men’s manicure and pedicure': 'Czujnik ruchu, timer w polu widzenia stylistki, miejsce na długie paznokcie, manicure męski i pedicure',
      '2-year warranty': '2 lata gwarancji',
      'Professional wipes for preparing and cleansing nails.': 'Profesjonalne waciki do przygotowania i oczyszczania paznokci.',
      'Durable, textured material': 'Wytrzymały, teksturowany materiał',
      'Removes impurities, product residue and the gel dispersion layer': 'Usuwa zanieczyszczenia, resztki produktów i warstwę dyspersyjną żelu',
      'Leaves no lint or fibres on the nail': 'Nie zostawia włókien na paznokciu',
      'Compact roll, perforated for easy tear-off': 'Kompaktowa rolka z perforacją – łatwo oderwać',
      '← Show all shops': '← Pokaż wszystkie sklepy',
      'No shops match your search.': 'Brak sklepów pasujących do wyszukiwania.',
      'Selected — press Ctrl+C': 'Zaznaczono — naciśnij Ctrl+C',
      'Search shop, city or country': 'Szukaj sklepu, miasta lub kraju',
      'Search shops': 'Szukaj sklepów',
      'Filter by country': 'Filtruj według kraju',
      'Photo': 'Zdjęcie',
      'Two LOOMI Sol UV/LED lamps in warm window light': 'Dwie lampy LOOMI Sol UV/LED w ciepłym świetle z okna',
      'LOOMI HALO LED light, white': 'Lampa LOOMI HALO LED, biała',
      'LOOMI HALO LED light, black': 'Lampa LOOMI HALO LED, czarna',
      'LOOMI Sol lamp next to its box': 'Lampa LOOMI Sol obok opakowania',
      'LOOMI Sol held in two hands': 'Lampa LOOMI Sol trzymana w dłoniach',
      'LOOMI Sol, back view with display and buttons': 'LOOMI Sol, widok z tyłu z wyświetlaczem i przyciskami',
      'LOOMI Sol carried by its handle': 'LOOMI Sol niesiona za uchwyt',
      'LOOMI Sol in use at a manicure desk': 'LOOMI Sol w użyciu przy stanowisku manicure',
      'LOOMI Sol mirrored interior with 48 diodes': 'Lustrzane wnętrze LOOMI Sol z 48 diodami',
      'A roll of LOOMI lint-free nail wipes with one wipe torn off': 'Rolka bezpyłowych wacików LOOMI z jednym oderwanym wacikiem',
      'Two rolls of LOOMI lint-free nail wipes': 'Dwie rolki bezpyłowych wacików LOOMI',
      'Tearing a LOOMI wipe off along the perforation': 'Odrywanie wacika LOOMI wzdłuż perforacji',
      'LOOMI wipes in use: cleansing and wiping the nail': 'Waciki LOOMI w użyciu: oczyszczanie i przecieranie paznokcia',
      'LOOMI — where to buy': 'LOOMI — gdzie kupić'
    },
    de: {
      'Products': 'Produkte',
      'Where to buy': 'Wo kaufen',
      'Become a distributor': 'Händler werden',
      'Light. Simple. Perfect.': 'Licht. Einfach. Perfekt.',
      'Made for nail professionals': 'Gemacht für Nagelprofis',
      'LOOMI creates equipment and everyday essentials for manicure and pedicure studios: desk lighting, UV/LED curing lamps, lint-free wipes and more on the way.': 'LOOMI entwickelt Geräte und Verbrauchsmaterialien für Maniküre- und Pediküre-Studios: Arbeitsplatzbeleuchtung, UV/LED-Lichthärtungslampen, fusselfreie Pads und bald noch mehr.',
      'Find a shop': 'Shop finden',
      'Our range': 'Unser Sortiment',
      'Available from our distributors and partner shops in many countries. New products are on the way.': 'Erhältlich bei unseren Händlern und Partnershops in vielen Ländern. Neue Produkte sind bereits unterwegs.',
      'Colours': 'Farben',
      'White': 'Weiß',
      'Black': 'Schwarz',
      'HALO LED light': 'HALO LED-Licht',
      'LOOMI HALO LED LIGHT is an LED light bulb with a standard E27 screw base, designed specifically for photo and video content creation. It provides soft, diffused and flicker-free light that evenly illuminates the workspace, helping to reduce harsh shadows and unwanted glare. Its specially designed bulb housing creates a softbox-like lighting effect, delivering soft, flattering and even illumination that makes hands, nails and products look great on camera.': 'LOOMI HALO LED LIGHT ist eine LED-Lampe mit Standard-E27-Sockel, speziell entwickelt für Foto- und Videoaufnahmen. Sie liefert weiches, diffuses und flimmerfreies Licht, das den Arbeitsplatz gleichmäßig ausleuchtet und harte Schatten sowie störende Reflexionen reduziert. Das speziell gestaltete Gehäuse erzeugt einen Softbox-ähnlichen Effekt: weiches, schmeichelndes und gleichmäßiges Licht, mit dem Hände, Nägel und Produkte vor der Kamera großartig aussehen.',
      'Sol UV/LED lamp': 'Sol UV/LED-Lampe',
      'LOOMI SOL is a professional UV/LED nail lamp for curing all types of light-curing materials. 48 evenly distributed diodes (365 + 405 nm) with a maximum power of 80 W cure all five nails at once. The inside of the lamp is fully mirrored, so the light is reflected evenly and there are no dead zones. Four timer modes – 10, 30 and 60 s plus a 90 s Low Heat Mode that gradually increases intensity for clients sensitive to heat – four power levels and a half-diode mode to reduce UV exposure. The LOOMI passive heat dissipation system keeps the 80 W output stable without a fan and without noise. A built-in motion sensor, a timer within the technician’s view and a spacious chamber for long nails, men’s manicure and pedicure. 2-year warranty.': 'LOOMI SOL ist eine professionelle UV/LED-Nagellampe zum Aushärten aller lichthärtenden Materialien. 48 gleichmäßig verteilte Dioden (365 + 405 nm) mit maximal 80 W härten alle fünf Nägel gleichzeitig aus. Das Innere der Lampe ist komplett verspiegelt, sodass das Licht gleichmäßig reflektiert wird und keine toten Zonen entstehen. Vier Timer-Modi – 10, 30 und 60 s sowie ein 90-s-Low-Heat-Modus, der die Intensität für hitzeempfindliche Kundinnen schrittweise erhöht – vier Leistungsstufen und ein Halb-Dioden-Modus zur Reduzierung der UV-Belastung. Das passive Wärmeableitungssystem von LOOMI hält die 80 W Leistung stabil – ohne Lüfter und geräuschlos. Integrierter Bewegungssensor, Timer im Blickfeld der Nageldesignerin und eine geräumige Kammer für lange Nägel, Herrenmaniküre und Pediküre. 2 Jahre Garantie.',
      'Versions': 'Ausführungen',
      'Mains powered': 'Netzbetrieb',
      'With battery': 'Mit Akku',
      'Lint-free nail wipes': 'Fusselfreie Nagelpads',
      'LOOMI Nail Wipes are professional lint-free wipes for preparing and cleansing nails during manicure treatments. Made from durable, textured material, they effectively remove impurities, product residue and the gel dispersion layer without leaving lint or fibers on the nail surface. Compact roll packaging – wipes are perforated for easy tear-off.': 'LOOMI Nail Wipes sind professionelle fusselfreie Pads zum Vorbereiten und Reinigen der Nägel bei der Maniküre. Aus robustem, strukturiertem Material entfernen sie zuverlässig Verunreinigungen, Produktreste und die Gel-Dispersionsschicht, ohne Fusseln oder Fasern auf dem Nagel zu hinterlassen. Kompakte Rollenverpackung – die Pads sind perforiert und lassen sich leicht abreißen.',
      '500 pcs per roll': '500 Stück pro Rolle',
      'Where to buy LOOMI': 'Wo Sie LOOMI kaufen',
      'Official distributors and online shops. Tap a pin or pick a shop from the list.': 'Offizielle Händler und Onlineshops. Tippen Sie auf eine Markierung oder wählen Sie einen Shop aus der Liste.',
      'shops in': 'Shops in',
      'countries': 'Ländern',
      'Loading map…': 'Karte wird geladen…',
      'The map could not load. The list of shops still works.': 'Die Karte konnte nicht geladen werden. Die Shopliste funktioniert weiterhin.',
      'Become a LOOMI distributor': 'Werden Sie LOOMI-Händler',
      'We are looking for distributors, wholesalers and nail shops in every country. Write to us with your company name, country and a few words about your business, and we will get back to you with our offer.': 'Wir suchen Distributoren, Großhändler und Nagelshops in allen Ländern. Schreiben Sie uns Ihren Firmennamen, Ihr Land und ein paar Worte zu Ihrem Unternehmen – wir melden uns mit unserem Angebot.',
      'Write to us': 'Schreiben Sie uns',
      'Send an e-mail': 'E-Mail senden',
      'Copy address': 'Adresse kopieren',
      'Copied': 'Kopiert',
      'Website': 'Website',
      'All': 'Alle',
      'LOOMI HALO LED light with its box': 'LOOMI HALO LED-Licht mit Verpackung',
      'Pinch or use Ctrl + scroll to zoom the map': 'Mit zwei Fingern zoomen oder Strg + Scrollen verwenden',
      'Control panel and timer in the technician’s view': 'Bedienfeld und Timer im Blickfeld der Nageldesignerin',
      'Passive cooling: stable curing with no fan and no noise': 'Passive Kühlung: stabile Aushärtung ohne Lüfter und geräuschlos',
      'A professional UV/LED nail lamp.': 'Eine professionelle UV/LED-Nagellampe.',
      '48 diodes (365 + 405 nm), up to 80 W': '48 Dioden (365 + 405 nm), bis 80 W',
      'Spacious chamber for long nails, men’s manicure and pedicure': 'Geräumige Kammer für lange Nägel, Herrenmaniküre und Pediküre',
      'Motion sensor and a timer in the technician’s view': 'Bewegungssensor und Timer im Blickfeld der Nageldesignerin',
      'An LED bulb made for photo and video content.': 'Eine LED-Lampe für Foto- und Videoaufnahmen.',
      'Standard E27 screw base': 'Standard-E27-Sockel',
      'Soft, diffused, flicker-free light': 'Weiches, diffuses, flimmerfreies Licht',
      'Softbox-like effect from a specially designed housing': 'Softbox-Effekt dank speziell gestaltetem Gehäuse',
      'Fewer harsh shadows and less glare': 'Weniger harte Schatten und Reflexionen',
      'Hands, nails and products look great on camera': 'Hände, Nägel und Produkte sehen vor der Kamera großartig aus',
      'A professional lamp for all light-curing materials.': 'Eine Profi-Lampe für alle lichthärtenden Materialien.',
      '48 diodes (365 + 405 nm), up to 80 W – cures all five nails at once': '48 Dioden (365 + 405 nm), bis 80 W – härtet alle fünf Nägel gleichzeitig',
      'Fully mirrored inside: even light, no dead zones': 'Komplett verspiegelt: gleichmäßiges Licht, keine toten Zonen',
      'Timer 10 / 30 / 60 s + 90 s Low Heat Mode for heat-sensitive clients': 'Timer 10 / 30 / 60 s + 90-s-Low-Heat-Modus für hitzeempfindliche Kundinnen',
      '4 power levels and a half-diode mode to reduce UV exposure': '4 Leistungsstufen und Halb-Dioden-Modus für weniger UV-Belastung',
      'Passive cooling: stable 80 W with no fan and no noise': 'Passive Kühlung: stabile 80 W ohne Lüfter und geräuschlos',
      'Motion sensor, timer in the technician’s view, room for long nails, men’s manicure and pedicure': 'Bewegungssensor, Timer im Blickfeld, Platz für lange Nägel, Herrenmaniküre und Pediküre',
      '2-year warranty': '2 Jahre Garantie',
      'Professional wipes for preparing and cleansing nails.': 'Profi-Pads zum Vorbereiten und Reinigen der Nägel.',
      'Durable, textured material': 'Robustes, strukturiertes Material',
      'Removes impurities, product residue and the gel dispersion layer': 'Entfernt Verunreinigungen, Produktreste und die Gel-Dispersionsschicht',
      'Leaves no lint or fibres on the nail': 'Hinterlässt keine Fusseln oder Fasern auf dem Nagel',
      'Compact roll, perforated for easy tear-off': 'Kompakte Rolle, perforiert zum leichten Abreißen',
      '← Show all shops': '← Alle Shops anzeigen',
      'No shops match your search.': 'Keine Shops gefunden.',
      'Selected — press Ctrl+C': 'Markiert – Strg+C drücken',
      'Search shop, city or country': 'Shop, Stadt oder Land suchen',
      'Search shops': 'Shops suchen',
      'Filter by country': 'Nach Land filtern',
      'Photo': 'Foto',
      'Two LOOMI Sol UV/LED lamps in warm window light': 'Zwei LOOMI Sol UV/LED-Lampen im warmen Fensterlicht',
      'LOOMI HALO LED light, white': 'LOOMI HALO LED-Licht, weiß',
      'LOOMI HALO LED light, black': 'LOOMI HALO LED-Licht, schwarz',
      'LOOMI Sol lamp next to its box': 'LOOMI Sol-Lampe neben ihrer Verpackung',
      'LOOMI Sol held in two hands': 'LOOMI Sol in zwei Händen gehalten',
      'LOOMI Sol, back view with display and buttons': 'LOOMI Sol, Rückansicht mit Display und Tasten',
      'LOOMI Sol carried by its handle': 'LOOMI Sol am Griff getragen',
      'LOOMI Sol in use at a manicure desk': 'LOOMI Sol im Einsatz am Maniküretisch',
      'LOOMI Sol mirrored interior with 48 diodes': 'Verspiegeltes Innere der LOOMI Sol mit 48 Dioden',
      'A roll of LOOMI lint-free nail wipes with one wipe torn off': 'Eine Rolle LOOMI fusselfreier Nagelpads, ein Pad abgerissen',
      'Two rolls of LOOMI lint-free nail wipes': 'Zwei Rollen LOOMI fusselfreier Nagelpads',
      'Tearing a LOOMI wipe off along the perforation': 'Ein LOOMI-Pad wird an der Perforation abgerissen',
      'LOOMI wipes in use: cleansing and wiping the nail': 'LOOMI-Pads im Einsatz: Nagel reinigen und abwischen',
      'LOOMI — where to buy': 'LOOMI — wo kaufen'
    },
    fr: {
      'Products': 'Produits',
      'Where to buy': 'Où acheter',
      'Become a distributor': 'Devenir distributeur',
      'Light. Simple. Perfect.': 'Lumière. Simplicité. Perfection.',
      'Made for nail professionals': 'Conçu pour les professionnels de l’ongle',
      'LOOMI creates equipment and everyday essentials for manicure and pedicure studios: desk lighting, UV/LED curing lamps, lint-free wipes and more on the way.': 'LOOMI crée des équipements et des essentiels du quotidien pour les instituts de manucure et de pédicure : éclairage de poste, lampes UV/LED de catalysation, lingettes non pelucheuses, et bien plus à venir.',
      'Find a shop': 'Trouver une boutique',
      'Our range': 'Notre gamme',
      'Available from our distributors and partner shops in many countries. New products are on the way.': 'Disponible chez nos distributeurs et boutiques partenaires dans de nombreux pays. De nouveaux produits arrivent bientôt.',
      'Colours': 'Couleurs',
      'White': 'Blanc',
      'Black': 'Noir',
      'HALO LED light': 'Lampe LED HALO',
      'LOOMI HALO LED LIGHT is an LED light bulb with a standard E27 screw base, designed specifically for photo and video content creation. It provides soft, diffused and flicker-free light that evenly illuminates the workspace, helping to reduce harsh shadows and unwanted glare. Its specially designed bulb housing creates a softbox-like lighting effect, delivering soft, flattering and even illumination that makes hands, nails and products look great on camera.': 'LOOMI HALO LED LIGHT est une ampoule LED à culot standard E27, conçue spécialement pour la création de photos et de vidéos. Elle diffuse une lumière douce, homogène et sans scintillement qui éclaire uniformément le poste de travail et réduit les ombres dures et les reflets indésirables. Son boîtier spécialement conçu crée un effet de type softbox : une lumière douce, flatteuse et uniforme qui sublime les mains, les ongles et les produits à l’image.',
      'Sol UV/LED lamp': 'Lampe UV/LED Sol',
      'LOOMI SOL is a professional UV/LED nail lamp for curing all types of light-curing materials. 48 evenly distributed diodes (365 + 405 nm) with a maximum power of 80 W cure all five nails at once. The inside of the lamp is fully mirrored, so the light is reflected evenly and there are no dead zones. Four timer modes – 10, 30 and 60 s plus a 90 s Low Heat Mode that gradually increases intensity for clients sensitive to heat – four power levels and a half-diode mode to reduce UV exposure. The LOOMI passive heat dissipation system keeps the 80 W output stable without a fan and without noise. A built-in motion sensor, a timer within the technician’s view and a spacious chamber for long nails, men’s manicure and pedicure. 2-year warranty.': 'LOOMI SOL est une lampe à ongles UV/LED professionnelle pour la catalysation de tous les matériaux photopolymérisables. 48 diodes réparties uniformément (365 + 405 nm), d’une puissance maximale de 80 W, catalysent les cinq ongles à la fois. L’intérieur de la lampe est entièrement en miroir : la lumière est réfléchie de façon homogène, sans zones mortes. Quatre modes de minuterie – 10, 30 et 60 s, plus un mode Low Heat de 90 s qui augmente progressivement l’intensité pour les clientes sensibles à la chaleur – quatre niveaux de puissance et un mode demi-diodes pour réduire l’exposition aux UV. Le système de dissipation passive de la chaleur LOOMI maintient une puissance stable de 80 W, sans ventilateur et sans bruit. Capteur de mouvement intégré, minuterie dans le champ de vision de la prothésiste et chambre spacieuse pour les ongles longs, la manucure homme et la pédicure. Garantie 2 ans.',
      'Versions': 'Versions',
      'Mains powered': 'Sur secteur',
      'With battery': 'Avec batterie',
      'Lint-free nail wipes': 'Lingettes non pelucheuses pour ongles',
      'LOOMI Nail Wipes are professional lint-free wipes for preparing and cleansing nails during manicure treatments. Made from durable, textured material, they effectively remove impurities, product residue and the gel dispersion layer without leaving lint or fibers on the nail surface. Compact roll packaging – wipes are perforated for easy tear-off.': 'Les LOOMI Nail Wipes sont des lingettes professionnelles non pelucheuses pour préparer et nettoyer les ongles lors des soins de manucure. Fabriquées dans un matériau résistant et texturé, elles éliminent efficacement les impuretés, les résidus de produit et la couche de dispersion du gel sans laisser de peluches ni de fibres sur l’ongle. Conditionnement compact en rouleau – les lingettes sont prédécoupées pour se détacher facilement.',
      '500 pcs per roll': '500 pièces par rouleau',
      'Where to buy LOOMI': 'Où acheter LOOMI',
      'Official distributors and online shops. Tap a pin or pick a shop from the list.': 'Distributeurs officiels et boutiques en ligne. Touchez un repère ou choisissez une boutique dans la liste.',
      'shops in': 'boutiques dans',
      'countries': 'pays',
      'Loading map…': 'Chargement de la carte…',
      'The map could not load. The list of shops still works.': 'La carte n’a pas pu se charger. La liste des boutiques fonctionne toujours.',
      'Become a LOOMI distributor': 'Devenez distributeur LOOMI',
      'We are looking for distributors, wholesalers and nail shops in every country. Write to us with your company name, country and a few words about your business, and we will get back to you with our offer.': 'Nous recherchons des distributeurs, des grossistes et des boutiques spécialisées ongles dans tous les pays. Écrivez-nous en indiquant le nom de votre entreprise, votre pays et quelques mots sur votre activité : nous reviendrons vers vous avec notre offre.',
      'Write to us': 'Écrivez-nous',
      'Send an e-mail': 'Envoyer un e-mail',
      'Copy address': 'Copier l’adresse',
      'Copied': 'Copié',
      'Website': 'Site web',
      'All': 'Tous',
      'LOOMI HALO LED light with its box': 'Lampe LED LOOMI HALO avec sa boîte',
      'Pinch or use Ctrl + scroll to zoom the map': 'Pincez ou utilisez Ctrl + molette pour zoomer',
      'Control panel and timer in the technician’s view': 'Panneau de commande et minuterie dans le champ de vision de la prothésiste',
      'Passive cooling: stable curing with no fan and no noise': 'Refroidissement passif : catalysation stable, sans ventilateur ni bruit',
      'A professional UV/LED nail lamp.': 'Une lampe à ongles UV/LED professionnelle.',
      '48 diodes (365 + 405 nm), up to 80 W': '48 diodes (365 + 405 nm), jusqu’à 80 W',
      'Spacious chamber for long nails, men’s manicure and pedicure': 'Chambre spacieuse pour ongles longs, manucure homme et pédicure',
      'Motion sensor and a timer in the technician’s view': 'Capteur de mouvement et minuterie dans le champ de vision de la prothésiste',
      'An LED bulb made for photo and video content.': 'Une ampoule LED conçue pour la photo et la vidéo.',
      'Standard E27 screw base': 'Culot standard E27',
      'Soft, diffused, flicker-free light': 'Lumière douce, diffuse et sans scintillement',
      'Softbox-like effect from a specially designed housing': 'Effet softbox grâce à un boîtier spécialement conçu',
      'Fewer harsh shadows and less glare': 'Moins d’ombres dures et de reflets',
      'Hands, nails and products look great on camera': 'Mains, ongles et produits sublimés à l’image',
      'A professional lamp for all light-curing materials.': 'Une lampe professionnelle pour tous les matériaux photopolymérisables.',
      '48 diodes (365 + 405 nm), up to 80 W – cures all five nails at once': '48 diodes (365 + 405 nm), jusqu’à 80 W – catalyse les cinq ongles à la fois',
      'Fully mirrored inside: even light, no dead zones': 'Intérieur entièrement en miroir : lumière homogène, sans zones mortes',
      'Timer 10 / 30 / 60 s + 90 s Low Heat Mode for heat-sensitive clients': 'Minuterie 10 / 30 / 60 s + mode Low Heat 90 s pour les clientes sensibles à la chaleur',
      '4 power levels and a half-diode mode to reduce UV exposure': '4 niveaux de puissance et mode demi-diodes pour moins d’exposition UV',
      'Passive cooling: stable 80 W with no fan and no noise': 'Refroidissement passif : 80 W stables, sans ventilateur ni bruit',
      'Motion sensor, timer in the technician’s view, room for long nails, men’s manicure and pedicure': 'Capteur de mouvement, minuterie visible, espace pour ongles longs, manucure homme et pédicure',
      '2-year warranty': 'Garantie 2 ans',
      'Professional wipes for preparing and cleansing nails.': 'Des lingettes professionnelles pour préparer et nettoyer les ongles.',
      'Durable, textured material': 'Matériau résistant et texturé',
      'Removes impurities, product residue and the gel dispersion layer': 'Élimine impuretés, résidus de produit et couche de dispersion du gel',
      'Leaves no lint or fibres on the nail': 'Ne laisse ni peluches ni fibres sur l’ongle',
      'Compact roll, perforated for easy tear-off': 'Rouleau compact, prédécoupé pour un détachement facile',
      '← Show all shops': '← Voir toutes les boutiques',
      'No shops match your search.': 'Aucune boutique ne correspond à votre recherche.',
      'Selected — press Ctrl+C': 'Sélectionné — appuyez sur Ctrl+C',
      'Search shop, city or country': 'Rechercher une boutique, une ville ou un pays',
      'Search shops': 'Rechercher des boutiques',
      'Filter by country': 'Filtrer par pays',
      'Photo': 'Photo',
      'Two LOOMI Sol UV/LED lamps in warm window light': 'Deux lampes UV/LED LOOMI Sol dans la lumière chaude d’une fenêtre',
      'LOOMI HALO LED light, white': 'Lampe LED LOOMI HALO, blanche',
      'LOOMI HALO LED light, black': 'Lampe LED LOOMI HALO, noire',
      'LOOMI Sol lamp next to its box': 'Lampe LOOMI Sol à côté de sa boîte',
      'LOOMI Sol held in two hands': 'LOOMI Sol tenue à deux mains',
      'LOOMI Sol, back view with display and buttons': 'LOOMI Sol, vue arrière avec écran et boutons',
      'LOOMI Sol carried by its handle': 'LOOMI Sol portée par sa poignée',
      'LOOMI Sol in use at a manicure desk': 'LOOMI Sol utilisée sur une table de manucure',
      'LOOMI Sol mirrored interior with 48 diodes': 'Intérieur en miroir de la LOOMI Sol avec 48 diodes',
      'A roll of LOOMI lint-free nail wipes with one wipe torn off': 'Un rouleau de lingettes LOOMI non pelucheuses, une lingette détachée',
      'Two rolls of LOOMI lint-free nail wipes': 'Deux rouleaux de lingettes LOOMI non pelucheuses',
      'Tearing a LOOMI wipe off along the perforation': 'Détacher une lingette LOOMI le long des pointillés',
      'LOOMI wipes in use: cleansing and wiping the nail': 'Lingettes LOOMI en utilisation : nettoyage de l’ongle',
      'LOOMI — where to buy': 'LOOMI — où acheter'
    },
    es: {
      'Products': 'Productos',
      'Where to buy': 'Dónde comprar',
      'Become a distributor': 'Hazte distribuidor',
      'Light. Simple. Perfect.': 'Luz. Sencillez. Perfección.',
      'Made for nail professionals': 'Creado para profesionales de las uñas',
      'LOOMI creates equipment and everyday essentials for manicure and pedicure studios: desk lighting, UV/LED curing lamps, lint-free wipes and more on the way.': 'LOOMI crea equipos y productos esenciales para salones de manicura y pedicura: iluminación para el puesto de trabajo, lámparas de secado UV/LED, toallitas sin pelusa y mucho más que está por llegar.',
      'Find a shop': 'Encuentra una tienda',
      'Our range': 'Nuestra gama',
      'Available from our distributors and partner shops in many countries. New products are on the way.': 'Disponible en nuestros distribuidores y tiendas asociadas en muchos países. Pronto llegarán nuevos productos.',
      'Colours': 'Colores',
      'White': 'Blanco',
      'Black': 'Negro',
      'HALO LED light': 'Luz LED HALO',
      'LOOMI HALO LED LIGHT is an LED light bulb with a standard E27 screw base, designed specifically for photo and video content creation. It provides soft, diffused and flicker-free light that evenly illuminates the workspace, helping to reduce harsh shadows and unwanted glare. Its specially designed bulb housing creates a softbox-like lighting effect, delivering soft, flattering and even illumination that makes hands, nails and products look great on camera.': 'LOOMI HALO LED LIGHT es una bombilla LED con casquillo estándar E27, diseñada especialmente para crear fotos y vídeos. Ofrece una luz suave, difusa y sin parpadeo que ilumina el puesto de trabajo de forma uniforme y reduce las sombras duras y los reflejos no deseados. Su carcasa, especialmente diseñada, crea un efecto similar al de una softbox: una luz suave, favorecedora y uniforme con la que manos, uñas y productos lucen geniales ante la cámara.',
      'Sol UV/LED lamp': 'Lámpara UV/LED Sol',
      'LOOMI SOL is a professional UV/LED nail lamp for curing all types of light-curing materials. 48 evenly distributed diodes (365 + 405 nm) with a maximum power of 80 W cure all five nails at once. The inside of the lamp is fully mirrored, so the light is reflected evenly and there are no dead zones. Four timer modes – 10, 30 and 60 s plus a 90 s Low Heat Mode that gradually increases intensity for clients sensitive to heat – four power levels and a half-diode mode to reduce UV exposure. The LOOMI passive heat dissipation system keeps the 80 W output stable without a fan and without noise. A built-in motion sensor, a timer within the technician’s view and a spacious chamber for long nails, men’s manicure and pedicure. 2-year warranty.': 'LOOMI SOL es una lámpara de uñas UV/LED profesional para curar todo tipo de materiales fotopolimerizables. 48 diodos distribuidos uniformemente (365 + 405 nm) con una potencia máxima de 80 W curan las cinco uñas a la vez. El interior de la lámpara es completamente espejado, por lo que la luz se refleja de forma uniforme y no hay zonas muertas. Cuatro modos de temporizador – 10, 30 y 60 s, más un modo Low Heat de 90 s que aumenta gradualmente la intensidad para clientas sensibles al calor –, cuatro niveles de potencia y un modo de medio diodo para reducir la exposición UV. El sistema pasivo de disipación de calor LOOMI mantiene estable la potencia de 80 W, sin ventilador y sin ruido. Sensor de movimiento integrado, temporizador a la vista de la manicurista y una cámara amplia para uñas largas, manicura masculina y pedicura. 2 años de garantía.',
      'Versions': 'Versiones',
      'Mains powered': 'Con cable',
      'With battery': 'Con batería',
      'Lint-free nail wipes': 'Toallitas sin pelusa para uñas',
      'LOOMI Nail Wipes are professional lint-free wipes for preparing and cleansing nails during manicure treatments. Made from durable, textured material, they effectively remove impurities, product residue and the gel dispersion layer without leaving lint or fibers on the nail surface. Compact roll packaging – wipes are perforated for easy tear-off.': 'LOOMI Nail Wipes son toallitas profesionales sin pelusa para preparar y limpiar las uñas durante la manicura. Fabricadas con un material resistente y texturizado, eliminan eficazmente impurezas, restos de producto y la capa de dispersión del gel sin dejar pelusas ni fibras en la uña. Envase compacto en rollo: las toallitas vienen precortadas para arrancarlas con facilidad.',
      '500 pcs per roll': '500 uds. por rollo',
      'Where to buy LOOMI': 'Dónde comprar LOOMI',
      'Official distributors and online shops. Tap a pin or pick a shop from the list.': 'Distribuidores oficiales y tiendas online. Toca un marcador o elige una tienda de la lista.',
      'shops in': 'tiendas en',
      'countries': 'países',
      'Loading map…': 'Cargando mapa…',
      'The map could not load. The list of shops still works.': 'No se ha podido cargar el mapa. La lista de tiendas sigue funcionando.',
      'Become a LOOMI distributor': 'Hazte distribuidor de LOOMI',
      'We are looking for distributors, wholesalers and nail shops in every country. Write to us with your company name, country and a few words about your business, and we will get back to you with our offer.': 'Buscamos distribuidores, mayoristas y tiendas de uñas en todos los países. Escríbenos con el nombre de tu empresa, tu país y unas palabras sobre tu negocio, y te responderemos con nuestra oferta.',
      'Write to us': 'Escríbenos',
      'Send an e-mail': 'Enviar un e-mail',
      'Copy address': 'Copiar dirección',
      'Copied': 'Copiado',
      'Website': 'Web',
      'All': 'Todos',
      'LOOMI HALO LED light with its box': 'Luz LED LOOMI HALO con su caja',
      'Pinch or use Ctrl + scroll to zoom the map': 'Pellizca o usa Ctrl + rueda para hacer zoom',
      'Control panel and timer in the technician’s view': 'Panel de control y temporizador a la vista de la manicurista',
      'Passive cooling: stable curing with no fan and no noise': 'Refrigeración pasiva: curado estable sin ventilador ni ruido',
      'A professional UV/LED nail lamp.': 'Una lámpara de uñas UV/LED profesional.',
      '48 diodes (365 + 405 nm), up to 80 W': '48 diodos (365 + 405 nm), hasta 80 W',
      'Spacious chamber for long nails, men’s manicure and pedicure': 'Cámara amplia para uñas largas, manicura masculina y pedicura',
      'Motion sensor and a timer in the technician’s view': 'Sensor de movimiento y temporizador a la vista de la manicurista',
      'An LED bulb made for photo and video content.': 'Una bombilla LED creada para foto y vídeo.',
      'Standard E27 screw base': 'Casquillo estándar E27',
      'Soft, diffused, flicker-free light': 'Luz suave, difusa y sin parpadeo',
      'Softbox-like effect from a specially designed housing': 'Efecto softbox gracias a su carcasa especial',
      'Fewer harsh shadows and less glare': 'Menos sombras duras y reflejos',
      'Hands, nails and products look great on camera': 'Manos, uñas y productos lucen geniales ante la cámara',
      'A professional lamp for all light-curing materials.': 'Una lámpara profesional para todos los materiales fotopolimerizables.',
      '48 diodes (365 + 405 nm), up to 80 W – cures all five nails at once': '48 diodos (365 + 405 nm), hasta 80 W – cura las cinco uñas a la vez',
      'Fully mirrored inside: even light, no dead zones': 'Interior espejado: luz uniforme, sin zonas muertas',
      'Timer 10 / 30 / 60 s + 90 s Low Heat Mode for heat-sensitive clients': 'Temporizador 10 / 30 / 60 s + modo Low Heat de 90 s para clientas sensibles al calor',
      '4 power levels and a half-diode mode to reduce UV exposure': '4 niveles de potencia y modo de medio diodo para reducir la exposición UV',
      'Passive cooling: stable 80 W with no fan and no noise': 'Refrigeración pasiva: 80 W estables sin ventilador ni ruido',
      'Motion sensor, timer in the technician’s view, room for long nails, men’s manicure and pedicure': 'Sensor de movimiento, temporizador a la vista, espacio para uñas largas, manicura masculina y pedicura',
      '2-year warranty': '2 años de garantía',
      'Professional wipes for preparing and cleansing nails.': 'Toallitas profesionales para preparar y limpiar las uñas.',
      'Durable, textured material': 'Material resistente y texturizado',
      'Removes impurities, product residue and the gel dispersion layer': 'Elimina impurezas, restos de producto y la capa de dispersión del gel',
      'Leaves no lint or fibres on the nail': 'No deja pelusas ni fibras en la uña',
      'Compact roll, perforated for easy tear-off': 'Rollo compacto, precortado para arrancar fácilmente',
      '← Show all shops': '← Ver todas las tiendas',
      'No shops match your search.': 'Ninguna tienda coincide con tu búsqueda.',
      'Selected — press Ctrl+C': 'Seleccionado — pulsa Ctrl+C',
      'Search shop, city or country': 'Busca tienda, ciudad o país',
      'Search shops': 'Buscar tiendas',
      'Filter by country': 'Filtrar por país',
      'Photo': 'Foto',
      'Two LOOMI Sol UV/LED lamps in warm window light': 'Dos lámparas UV/LED LOOMI Sol con la luz cálida de una ventana',
      'LOOMI HALO LED light, white': 'Luz LED LOOMI HALO, blanca',
      'LOOMI HALO LED light, black': 'Luz LED LOOMI HALO, negra',
      'LOOMI Sol lamp next to its box': 'Lámpara LOOMI Sol junto a su caja',
      'LOOMI Sol held in two hands': 'LOOMI Sol sujeta con las dos manos',
      'LOOMI Sol, back view with display and buttons': 'LOOMI Sol, vista trasera con pantalla y botones',
      'LOOMI Sol carried by its handle': 'LOOMI Sol llevada por el asa',
      'LOOMI Sol in use at a manicure desk': 'LOOMI Sol en uso en una mesa de manicura',
      'LOOMI Sol mirrored interior with 48 diodes': 'Interior espejado de la LOOMI Sol con 48 diodos',
      'A roll of LOOMI lint-free nail wipes with one wipe torn off': 'Un rollo de toallitas LOOMI sin pelusa con una toallita arrancada',
      'Two rolls of LOOMI lint-free nail wipes': 'Dos rollos de toallitas LOOMI sin pelusa',
      'Tearing a LOOMI wipe off along the perforation': 'Arrancando una toallita LOOMI por el precorte',
      'LOOMI wipes in use: cleansing and wiping the nail': 'Toallitas LOOMI en uso: limpiando la uña',
      'LOOMI — where to buy': 'LOOMI — dónde comprar'
    }
  };

  // Country names in the shop map, list and filter chips.
  var C = {
    pl: { Austria: 'Austria', Bulgaria: 'Bułgaria', Croatia: 'Chorwacja', Czechia: 'Czechy', Denmark: 'Dania', Estonia: 'Estonia', Finland: 'Finlandia', France: 'Francja', Germany: 'Niemcy', Greece: 'Grecja', Hungary: 'Węgry', Italy: 'Włochy', Latvia: 'Łotwa', Lithuania: 'Litwa', Netherlands: 'Holandia', Norway: 'Norwegia', Poland: 'Polska', Romania: 'Rumunia', Slovenia: 'Słowenia', Spain: 'Hiszpania' },
    de: { Austria: 'Österreich', Bulgaria: 'Bulgarien', Croatia: 'Kroatien', Czechia: 'Tschechien', Denmark: 'Dänemark', Estonia: 'Estland', Finland: 'Finnland', France: 'Frankreich', Germany: 'Deutschland', Greece: 'Griechenland', Hungary: 'Ungarn', Italy: 'Italien', Latvia: 'Lettland', Lithuania: 'Litauen', Netherlands: 'Niederlande', Norway: 'Norwegen', Poland: 'Polen', Romania: 'Rumänien', Slovenia: 'Slowenien', Spain: 'Spanien' },
    fr: { Austria: 'Autriche', Bulgaria: 'Bulgarie', Croatia: 'Croatie', Czechia: 'Tchéquie', Denmark: 'Danemark', Estonia: 'Estonie', Finland: 'Finlande', France: 'France', Germany: 'Allemagne', Greece: 'Grèce', Hungary: 'Hongrie', Italy: 'Italie', Latvia: 'Lettonie', Lithuania: 'Lituanie', Netherlands: 'Pays-Bas', Norway: 'Norvège', Poland: 'Pologne', Romania: 'Roumanie', Slovenia: 'Slovénie', Spain: 'Espagne' },
    es: { Austria: 'Austria', Bulgaria: 'Bulgaria', Croatia: 'Croacia', Czechia: 'Chequia', Denmark: 'Dinamarca', Estonia: 'Estonia', Finland: 'Finlandia', France: 'Francia', Germany: 'Alemania', Greece: 'Grecia', Hungary: 'Hungría', Italy: 'Italia', Latvia: 'Letonia', Lithuania: 'Lituania', Netherlands: 'Países Bajos', Norway: 'Noruega', Poland: 'Polonia', Romania: 'Rumanía', Slovenia: 'Eslovenia', Spain: 'España' }
  };
  var COUNTRY_RE = /\b(Austria|Bulgaria|Croatia|Czechia|Denmark|Estonia|Finland|France|Germany|Greece|Hungary|Italy|Latvia|Lithuania|Netherlands|Norway|Poland|Romania|Slovenia|Spain)\b/g;
  var ATTRS = ['alt', 'aria-label', 'placeholder', 'data-alt'];

  var lang = 'en';
  var busy = false;

  function pick() {
    var saved = null;
    try { saved = localStorage.getItem('loomi-lang'); } catch (e) {}
    if (saved && LANGS.indexOf(saved) >= 0) return saved;
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    var two = nav.slice(0, 2).toLowerCase();
    return LANGS.indexOf(two) >= 0 ? two : 'en';
  }

  function inShops(node) {
    var el = node.nodeType === 1 ? node : node.parentElement;
    return !!(el && el.closest && el.closest('#where'));
  }

  function tr(en, node) {
    if (lang === 'en') return en;
    var d = T[lang];
    var key = en.trim();
    if (d[key] !== undefined) return en.replace(key, d[key]);
    if (inShops(node)) return en.replace(COUNTRY_RE, function (m) { return C[lang][m] || m; });
    return en;
  }

  function doText(n) {
    if (n.__en === undefined) n.__en = n.nodeValue;
    var out = tr(n.__en, n);
    if (n.nodeValue !== out) n.nodeValue = out;
  }

  function doEl(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      var k = 'data-en-' + a;
      if (!el.hasAttribute(k)) el.setAttribute(k, el.getAttribute(a));
      var out = tr(el.getAttribute(k), el);
      if (el.getAttribute(a) !== out) el.setAttribute(a, out);
    }
  }

  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1) return;
    var tag = root.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || root.id === 'lmlang') return;
    doEl(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 1) {
          var t = n.tagName;
          if (t === 'SCRIPT' || t === 'STYLE' || t === 'NOSCRIPT' || n.id === 'lmlang') return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doEl(n); }
  }

  function apply() {
    busy = true;
    document.documentElement.lang = lang;
    if (document.__enTitle === undefined) document.__enTitle = document.title;
    document.title = lang === 'en' ? document.__enTitle : (T[lang][document.__enTitle] || document.__enTitle);
    walk(document.body);
    busy = false;
  }

  function setLang(l) {
    lang = l;
    try { localStorage.setItem('loomi-lang', l); } catch (e) {}
    apply();
    var s = document.getElementById('lmlang-sel');
    if (s && s.value !== l) s.value = l;
  }

  function addSwitcher() {
    var ul = document.querySelector('nav ul');
    if (!ul || document.getElementById('lmlang')) return;
    var st = document.createElement('style');
    st.textContent = '#lmlang{display:flex;align-items:center;flex:0 0 auto;margin-left:2px}' +
      'html body nav .logo{flex:0 0 auto}html body nav .logo img{width:auto;max-width:none;flex-shrink:0}html body nav ul{min-width:0}' +
      'html body nav ul li{flex:0 0 auto}' +
      '@media(max-width:640px){html body nav ul a{padding:10px 7px;font-size:14px}#lmlang select{padding:5px 20px 5px 9px;font-size:13px;background-position:calc(100% - 12px) 52%,calc(100% - 8px) 52%}}' +
      '@media(max-width:600px){html{scroll-padding-top:110px}html body nav .in{flex-wrap:wrap;height:auto;row-gap:0;padding-top:8px;padding-bottom:4px}' +
      'nav .logo{order:1}#lmlang{order:2;margin-left:auto}' +
      'html body nav ul{order:3;width:100%;justify-content:center;gap:2px;border-top:1px solid rgba(255,255,255,.14);margin-top:8px;overflow:visible}' +
      'html body nav ul{flex-wrap:wrap}html body nav ul li:first-child{display:block}html body nav ul a{padding:9px 9px;font-size:14px}}' +
      '@media(max-width:420px){html body nav ul a{padding:9px 6px;font-size:13px}}' +
      '#lmlang select{appearance:none;-webkit-appearance:none;background:transparent;color:#fff;border:1px solid rgba(255,255,255,.45);border-radius:999px;padding:6px 26px 6px 12px;font:inherit;font-size:14px;cursor:pointer;' +
      'background-image:linear-gradient(45deg,transparent 50%,#fff 50%),linear-gradient(135deg,#fff 50%,transparent 50%);background-position:calc(100% - 14px) 52%,calc(100% - 10px) 52%;background-size:4px 4px;background-repeat:no-repeat}' +
      '#lmlang select:hover{border-color:#fff}#lmlang option{color:#2a2118;background:#fff}';
    document.head.appendChild(st);
    var li = document.createElement('div');
    li.id = 'lmlang';
    var sel = document.createElement('select');
    sel.id = 'lmlang-sel';
    sel.setAttribute('aria-label', 'Language');
    LANGS.forEach(function (l) {
      var o = document.createElement('option');
      o.value = l; o.textContent = NAMES[l];
      sel.appendChild(o);
    });
    sel.value = lang;
    sel.addEventListener('change', function () { setLang(sel.value); });
    li.appendChild(sel);
    ul.parentNode.insertBefore(li, ul.nextSibling);
  }

  function init() {
    lang = pick();
    addSwitcher();
    apply();
    new MutationObserver(function (muts) {
      if (busy || lang === 'en') return;
      busy = true;
      muts.forEach(function (m) {
        if (m.type === 'characterData') {
          var n = m.target;
          if (n.nodeValue !== tr(n.__en === undefined ? n.nodeValue : n.__en, n)) { n.__en = n.nodeValue; doText(n); }
        } else {
          m.addedNodes.forEach(function (n) { walk(n); });
        }
      });
      busy = false;
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
