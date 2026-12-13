// Slovak. `ui` = strings keyed by data-i18n / I18N.t(); `data` = text-only overlays on the English globals
// (same shape, by array index; anything left out stays English: grades, hrefs, tech names, RGU module names).
window.I18N_PACKS = window.I18N_PACKS || {};
window.I18N_PACKS.sk = {
    ui: {
        'meta.title': 'Matus Illith — Softvérový inžinier, od strojového kódu po biznis prípad',
        'meta.desc': 'Matus Illith: softvérový inžinier, ktorý sa programovať naučil od strojového kódu cez systémy, bezpečnosť a cloud a ktorý okolo toho buduje produkty a podniky. Hľadá pozíciu absolventského softvérového inžiniera alebo Product Ownera.',
        'skip': 'Preskočiť na obsah',
        'nav.label': 'Sekcie',
        'nav.gap': 'Medzera',
        'nav.profile': 'Profil',
        'nav.ventures': 'Podniky',
        'nav.method': 'Metóda',
        'nav.proof': 'Dôkazy',
        'nav.stack': 'Celý stack',
        'nav.projects': 'Projekty',
        'nav.ai': 'AI',
        'nav.fit': 'Ako pracujem',
        'area.label': 'Filtrovať predmety podľa oblasti',
        'area.all': 'Všetko',
        'area.computing': 'Informatika',
        'area.ai': 'AI',
        'area.security': 'Kybernetická bezpečnosť',
        'area.none': 'Zatiaľ nič. Tieto prišli neskôr, na RGU.',
        'js.request': 'Správa a kód sú dostupné na požiadanie.',
        'js.request.cta': 'Napíšte mi na LinkedIne',
        'counter.title': 'Snímky prepínajte šípkami doľava a doprava',
        'lang.label': 'Jazyk',
        'lens.label': 'Vyberte, ktorú stranu si chcete prečítať',
        'lens.business': 'Biznis',
        'lens.build': 'Vývoj',
        'talk': 'Porozprávajme sa',
        's.cover': 'Úvod',
        's.problem': 'Medzera',
        's.profile': 'Profil',
        's.ventures': 'Podniky',
        's.method': 'Podnikanie',
        's.proof': 'Dôkazy',
        's.stack': 'Celý stack',
        's.side': 'Inžinierske projekty',
        's.ai': 'AI',
        's.fit': 'Ako pracujem',

        'cover.h1': 'Od strojového kódu k biznis prípadu.',
        'cover.lede.build': 'Najdomácnejšie sa cítim v Jave a C. Programovať som sa učil od stroja nahor (Turingove stroje, logické obvody, pamäť ručne), potom cez operačné systémy, bezpečnosť, cloud a web.',
        'cover.lede.business': 'Som softvérový inžinier, ktorý buduje produkt aj podnikanie okolo neho: rozprávam sa s ľuďmi, ktorí ho budú používať, rozhodujem, čo sa postaví ako prvé, a kód potom napíšem sám.',
        'cover.see.stack': 'Pozrite, čo som sa naučil <span aria-hidden="true">↓</span>',
        'cover.see.ventures': 'Pozrite si podniky <span aria-hidden="true">↓</span>',
        'cover.meta': 'Matus Illith · BSc (Hons) Computer Science, Robert Gordon University, Aberdeen · štúdium končím v roku 2027 · hľadám pozíciu absolventského softvérového inžiniera alebo Product Ownera',
        'cover.hint.build': 'Čítate najprv inžiniersku stranu. Prepnite na Biznis, ak chcete začať podnikmi a ľuďmi, s ktorými som ich budoval.',
        'cover.hint.business': 'Čítate najprv biznis stranu. Prepnite na Vývoj, ak chcete začať inžinierstvom a vzdelaním, ktoré za tým stoja.',

        'problem.h2': 'Väčšina produktov uviazne v medzere medzi tým, čo potrebuje biznis, a tým, čo inžinieri postavia.',
        'problem.big': 'Niekto musí túto medzeru vlastniť: rozumieť ľuďom, ktorí produkt budú používať, aj samotnému systému natoľko, aby vedel, čo je lacné a čo drahé. Na túto prácu sa pripravujem a robím ju na vlastných projektoch.',

        'profile.alt': 'Portrét: Matus Illith',
        'profile.h2': 'Jeden človek na oboch stranách stola.',
        'profile.1': '<strong>Objavovanie.</strong> Elev8 som budoval spolu s trénermi v Aberdeene a Bratislave.',
        'profile.2': '<strong>Plány vývoja.</strong> Najprv web, potom PC, potom mobil: poradie je zámerné.',
        'profile.3': '<strong>Vedenie.</strong> Viedol som technický tím pri prototype lekárskeho portálu pre HealthTech.',

        'ventures.h2': 'Dve veci, ktoré som postavil s reálnymi ľuďmi.',

        'method.h2': 'Metóda, ktorá stojí za podnikmi.',
        'method.big': 'Pirates Studies, môj modul v 3. ročníku na Robert Gordon University, vychádza z podnikateľského kurzu MIT a viedol ho dekan fakulty, ktorý študoval na MIT. Známka: A.',
        'method.1': '<strong>Príležitosti.</strong> Identifikovať a vyhodnocovať nové podnikateľské príležitosti: rozpoznať potreby trhu a inovačný potenciál.',
        'method.2': '<strong>Zákazníci.</strong> Pochopiť potreby zákazníkov, potom vyčísliť a odkomunikovať presvedčivú hodnotovú ponuku.',
        'method.3': '<strong>Biznis plány.</strong> Vytvárať víťazné biznis plány a škálovať startupy so stratégiou, operatívnym plánovaním a udržateľným rastom.',
        'method.4': '<strong>Prototypovanie.</strong> Prejsť od nízko- k vysokokvalitným prototypom cez iteratívny vývoj.',

        'proof.h2': 'Čísla, ktoré to potvrdzujú.',
        'proof.1': 'Tréneri, s ktorými som robil rozhovory',
        'proof.2': 'Vedúci posilňovní, s ktorými som robil rozhovory',
        'proof.3': 'Produkty dotiahnuté od nápadu po finálny výsledok',
        'proof.v1': '15',
        'proof.v2': '20',
        'proof.v3': '6',

        'stack.h2': 'Každá vrstva stacku, jeden človek.',

        'fiit.h2': 'Kde som sa naučil programovať: FIIT, Bratislava.',
        'fiit.big': 'BSc Informatika a informačná veda, 2022–23, na Slovenskej technickej univerzite. Matematika a teória, počítačové inžinierstvo a programovanie v C a Jave. Otvorte si predmet a uvidíte, čo som sa naučil.',
        'course.details': 'Podrobnosti o predmetoch <span aria-hidden="true">→</span>',

        'rgu.h2': 'Potom systémy, bezpečnosť a AI na Robert Gordon University.',
        'rgu.big': 'BSc (Hons) Computer Science, Aberdeen, 2023–2027. Otvorte si predmet a uvidíte, čo som sa naučil a akú mám známku.',

        'side.h2': 'Veci, ktoré som postavil, aby som pochopil, ako to funguje.',

        'ai.h2': 'Ako používam AI a kde jej neverím.',
        'ai.big': 'Dokáže nájsť riešenie na úrovni seniorného full-stack vývojára a potom prehliadnuť základný exploit, ako je SQL injection. Preto ju používam naplno a všetko kontrolujem.',
        'ai.give.h': 'Čo jej zverím.',
        'ai.give.1': '<strong>Testovanie, dizajn a výskum.</strong> Testy, frontend dizajn, výskum a rozbor hrubých nápadov na plány.',
        'ai.give.2': '<strong>Denná bezpečnostná slučka.</strong> Vyhľadá novo zverejnené zraniteľnosti a ja ich potom hľadám vo vlastných kódových bázach.',
        'ai.give.3': '<strong>Moje vlastné pravidlá.</strong> Claude skills, ktoré som napísal pre softvérovú architektúru, vývojové pravidlá a bezpečnosť, aby každá session začínala od nich.',
        'ai.keep.h': 'Čo neberiem bez kontroly.',
        'ai.keep.1': '<strong>Základy bezpečnosti.</strong> V mojich testoch stále zabúda na základné exploity, najčastejšie SQL injection, preto dotazy a vstupy kontrolujem ručne.',
        'ai.keep.2': '<strong>Penetračné testy.</strong> Claude Code ich spúšťa len proti serverom, ktoré vlastním, v izolovanom prostredí, a výsledky kontrolujem.',
        'ai.next': 'Ďalej: hostovať vlastné modely doma, keď budú hotové benchmarky NVIDIA DGX Spark a bude široko dostupný.',

        'fit.h2': 'Ako pracujem.',
        'fit.1': '<strong>Freediving a freeride.</strong> Pokoj pod tlakom a rešpekt voči riziku, ktoré nevidno.',
        'fit.2': '<strong>Posilňovňa.</strong> Nudná dôslednosť poráža občasné hrdinstvá.',
        'fit.3': '<strong>Gitara, teraz ukulele.</strong> Stále sa učím nový nástroj, zo začiatku zle, zámerne.',

        'ask.h2.build': 'Hľadáte partnera, ktorý rozumie softvéru od základov?',
        'ask.h2.business': 'Budujete niečo a potrebujete partnera, ktorý rozumie technológii aj biznisu?',
        'ask.big': 'Pôsobím medzi Spojeným kráľovstvom a Slovenskom. Pracujem naprieč celým stackom, od strojového kódu a pamäte cez kybernetickú bezpečnosť a cloud až po produkt nad tým. Ak chcete niekoho, s kým budovať, či už tím, startup alebo projekt, napíšte mi na LinkedIne a dohodnime si hovor.',
        'ask.linkedin': 'Napíšte mi na LinkedIn',

        // course pages
        'course.back': '<span aria-hidden="true">←</span> Späť na prezentáciu',
        'course.yearnav': 'Prejsť na ročník',
        'rgu.page.title': 'Robert Gordon University — BSc (Hons) Computer Science — Matus Illith',
        'rgu.page.desc': 'Každý modul štúdia BSc (Hons) Computer Science Matusa Illitha na Robert Gordon University v Aberdeene: čo sa naučil, známky a výstupy.',
        'rgu.page.meta': 'BSc (Hons) Computer Science · Aberdeen · 2023–2027',
        'rgu.page.big': 'Štvorročné honours štúdium, ktoré spája teóriu s praktickými zručnosťami z vývoja softvéru, návrhu systémov a architektúry počítačov. Som v poslednom ročníku.',
        'rgu.page.track': 'Priebeh štúdia',
        'rgu.page.y1': '1. ročník<br>Základy',
        'rgu.page.y2': '2. ročník<br>Rozvoj',
        'rgu.page.y3': '3. ročník',
        'rgu.page.y4': '4. ročník<br>Záverečný ročník<br><span class="status">Som tu</span>',
        'rgu.page.next': 'Kde to začalo: FIIT, Bratislava <span aria-hidden="true">→</span>',
        'fiit.page.title': 'FIIT, Slovenská technická univerzita — Matus Illith',
        'fiit.page.desc': 'Predmety a projekty z roka Matusa Illitha na FIIT STU v Bratislave, kde sa naučil programovať od stroja nahor.',
        'fiit.page.h1': 'FIIT, Slovenská technická univerzita',
        'fiit.page.meta': 'BSc Informatika a informačná veda · Bratislava · 2022–23',
        'fiit.page.big': 'Jeden rok, ktorý spájal teoretickú informatiku s praktickým programovaním, matematikou a počítačovým inžinierstvom. Dokončil som ho a potom som prešiel na Robert Gordon University v Aberdeene, aby som pokračoval v štúdiu informatiky.',
        'fiit.page.next': 'Ďalej: Robert Gordon University, Aberdeen <span aria-hidden="true">→</span>',

        // labels built in js/deck.js and js/course.js
        'js.tbd': 'TBD',
        'js.problem': 'Problém',
        'js.users': 'Používatelia',
        'js.decisions': 'Rozhodnutia',
        'js.outcome': 'Výsledok',
        'js.builtwith': 'Postavené na',
        'js.grade': 'Známka',
        'js.here': 'Som tu',
        'js.courses': 'Predmety',
        'js.projects': 'Kľúčové projekty',
        'js.close': 'Zavrieť',
        'js.report.cta': 'Prečítať správu (PDF)',
        'js.report.tab': 'Otvoriť na novej karte',

        // project-details.html, secret-page.html
        'legacy.logo': 'Portfólio',
        'legacy.nav.about': 'O mne',
        'legacy.nav.education': 'Vzdelanie',
        'legacy.nav.past': 'Minulé projekty',
        'legacy.nav.current': 'Aktuálne projekty',
        'legacy.nav.interests': 'Záujmy',
        'legacy.nav.contact': 'Kontakt',
        'legacy.rights': 'Všetky práva vyhradené.',
        'pd.title': 'Personal Trainer CRM - Podrobnosti o projekte',
        'pd.what': 'Čo robí',
        'pd.now': 'Kde je teraz',
        'pd.nowtbd': 'aktuálny stav a ďalší míľnik',
        'pd.f1': 'Plánovanie a správa tréningov',
        'pd.f2': 'Sledovanie pokroku klientov',
        'pd.f3': 'Tvorba a prideľovanie tréningových plánov',
        'pd.f4': 'Integrovaný systém správ',
        'pd.f5': 'Spracovanie platieb a správa predplatného',
        'pd.tech': 'Technologický stack',
        'pd.t1': 'Frontendový webový framework na tvorbu používateľského rozhrania',
        'pd.t2': 'Backendové služby vrátane autentifikácie, databázy a hostingu',
        'pd.t3': 'Spracovanie na backende a analýza dát',
        'pd.t4': 'Relačná databáza na ukladanie štruktúrovaných dát',
        'pd.t5': 'Architektúra API na komunikáciu klienta so serverom',
        'pd.t6': 'Cloudová infraštruktúra pre servery, výpočty, úložisko a nasadenia',
        'pd.t7': 'Integrácia spracovania platieb',
        'sp.title': 'Tajná stránka',
        'sp.back': 'Späť na podrobnosti o projekte',
        'sp.title.h': 'Nová éra softvéru',
        'sp.sub': 'Premieňame online koučing pomocou inteligentnej a výkonnej technológie.'
    },

    data: {
        EDU_FIIT: [
            {
                name: 'Matematická analýza',
                desc: 'Pokročilé matematické koncepty vrátane limít, derivácií, integrálov a ich využitia v informatike',
                learned: 'Vybudoval som pevný základ v matematickej analýze funkcií jednej premennej a v úvode do viacerých premenných. Derivovanie a integrovanie som aplikoval na optimalizačné a analytické úlohy bežné v informatike.',
                outcomes: ['Limity a spojitosť', 'Derivácie', 'Integrály', 'Optimalizácia', 'Základy radov', 'Aplikovaná matematika pre informatiku']
            },
            {
                name: 'Algebra',
                desc: 'Lineárna algebra, matice, vektorové priestory a algebraické štruktúry dôležité pre aplikácie v informatike',
                learned: 'Prebrali sme lineárnu algebru a diskrétne štruktúry využívané v grafike, strojovom učení a teoretickej informatike so zameraním na uvažovanie o systémoch a transformáciách.',
                outcomes: ['Matice', 'Vektorové priestory', 'Vlastné čísla', 'Sústavy rovníc', 'Grupy a okruhy (úvod)', 'Dôkazové techniky']
            },
            {
                name: 'Metódy inžinierskej práce',
                desc: 'Prístupy a metodiky riešenia problémov používané v inžinierskych odboroch s aplikáciou v informatike',
                learned: 'Precvičil som systematické inžinierske postupy, odhady a dokumentáciu používané na analýzu a riešenie technických problémov v informatickom kontexte.',
                outcomes: ['Formulácia problému', 'Modelovanie', 'Odhady', 'Technické správy', 'Tímová práca']
            },
            {
                name: 'Procedurálne programovanie',
                desc: 'Základy procedurálneho programovania, riadiace štruktúry a implementácia algoritmov (C)',
                learned: 'Naučil som sa nízkoúrovňové programovanie v C, správu pamäte a ladenie pri implementácii klasických algoritmov procedurálnymi postupmi.',
                outcomes: ['Jazyk C', 'Ukazovatele a pamäť', 'Riadenie toku', 'Dátové štruktúry (C)', 'Ladenie']
            },
            {
                name: 'Princípy počítačového inžinierstva',
                desc: 'Architektúra počítačov, hardvérové komponenty, digitálna logika a princípy návrhu systémov (Logisim)',
                learned: 'Skúmal som digitálnu logiku a základnú architektúru; navrhoval a simuloval som obvody v Logisime, aby som pochopil výpočet na úrovni hardvéru.',
                outcomes: ['Digitálna logika', 'Kombinačné obvody', 'Sekvenčné obvody', 'Logisim', 'Základy CPU']
            },
            {
                name: 'Dátové štruktúry a algoritmy',
                desc: 'Implementácia a analýza základných dátových štruktúr a algoritmov na efektívne riešenie problémov (Java)',
                learned: 'Implementoval som zoznamy, zásobníky, fronty, stromy a bežné algoritmy v Jave; zložitosť som vyhodnocoval cez Big O, aby som sa rozhodoval s ohľadom na výkon.',
                outcomes: ['Java', 'Triedenie a vyhľadávanie', 'Stromy a grafy', 'Analýza Big O', 'Návrh algoritmov']
            },
            {
                name: 'Teoretické základy informatiky',
                desc: 'Základné teórie výpočtu, teória automatov, formálne jazyky a výpočtová zložitosť (TuringMachine, Ram)',
                learned: 'Študoval som formálne modely výpočtu a zložitosti; implementoval som malé stroje a simulácie, aby som lepšie pochopil vypočítateľnosť.',
                outcomes: ['Automaty', 'Formálne jazyky', 'Turingove stroje', 'Model RAM', 'Základy zložitosti']
            },
            {
                name: 'Objektovo orientované programovanie',
                desc: 'Princípy objektovo orientovaného návrhu, dedenie, polymorfizmus, implementácia, návrhové vzory a viacvláknovosť (Java)',
                learned: 'Precvičil som OOP v Jave vrátane návrhu tried, vzorov a úvodu do súbežnosti, aby som vedel stavať udržiavateľné aplikácie.',
                outcomes: ['OOP (Java)', 'Návrhové vzory', 'Základy UML', 'Kolekcie', 'Viacvláknovosť (úvod)']
            }
        ],

        EDU_FIIT_PROJECTS: [
            {name: 'Sekvenčný logický obvod', desc: 'Postavil som sekvenčný logický obvod v LogiSime s využitím princípov digitálnej logiky a architektúry počítačov'},
            {name: 'Nízkoúrovňové programovanie', desc: 'Vytvoril som vlastný zreťazený zoznam a pole v jazyku C a simulácie RAM, aby som pochopil správu pamäte'},
            {name: 'Vývoj aplikácií v Jave', desc: 'Vytvoril som objektovo orientované aplikácie v Jave s návrhovými vzormi a súbežným programovaním'},
            {name: 'Turingov stroj', desc: 'Vyvinul som systém kombinatorických variácií implementovaný ako Turingov stroj, ktorý ukazuje princípy teórie výpočtov a techniky riešenia algoritmických problémov'}
        ],

        // RGU module names stay as the official English titles.
        EDU_RGU: [
            {
                y: '1. ročník · Základy',
                courses: [
                    {desc: 'Základy programátorskej logiky, algoritmov a prístupov k riešeniu problémov (JavaScript).'},
                    {desc: 'Techniky analýzy a riešenia výpočtových problémov pomocou štruktúrovaných postupov (R)'},
                    {desc: 'Praktické skúmanie mikrokontrolérov, hardvérových rozhraní a základov programovania Arduina'},
                    {desc: 'Princípy dizajnu zameraného na používateľa a kreatívneho riešenia problémov pre digitálne produkty'},
                    {desc: 'Vývoj responzívnych webových rozhraní v HTML, CSS a JavaScripte'},
                    {desc: 'Základné matematické pojmy pre informatiku vrátane diskrétnej matematiky a logiky (Python)'},
                    {desc: 'Princípy objektovo orientovaného programovania a vývoj aplikácií (Java)'}
                ]
            },
            {
                y: '2. ročník · Rozvoj',
                courses: [
                    {
                        reportNote: 'Moja správa k tomuto modulu: efektivita a bezpečnosť virtualizácie a k tomu Bash skripty na používateľské oprávnenia a plánované zálohy.',
                        desc: 'Princípy návrhu operačných systémov, virtualizácia, správa procesov, alokácia pamäte, skriptovanie OS a Docker.',
                        learned: 'Prebrali sme princípy moderných operačných systémov: správu procesov a pamäte, súborové systémy a plánovanie zdrojov v samostatných aj cloudových prostrediach. Pracoval som s virtualizačnými platformami, kontajnermi ako Docker a cloudovou infraštruktúrou, aby som pochopil nasadzovanie, monitorovanie a údržbu vo veľkom. Precvičil som si skriptovanie na úrovni OS (Bash na UBUNTU), automatizáciu (cron), zálohovacie stratégie a bezpečnosť a riadenie prístupu pri bezpečnej správe reálnych serverov a virtuálnych inštancií.',
                        outcomes: ['Skriptovanie v Bashi', 'Úlohy cron', 'Virtualizácia', 'Správa cloudu', 'Docker', 'Správa procesov', 'Správa pamäte', 'Zálohovanie a obnova', 'Bezpečnosť OS a riadenie prístupu']
                    },
                    {
                        desc: 'Pokročilé koncepty objektovo orientovaného programovania a implementácia návrhových vzorov v Jave',
                        learned: 'Prehĺbil som znalosť OOP uplatňovaním abstrakcie, dedenia, polymorfizmu, rozhraní a generík v Jave. Prešiel som celý SDLC od požiadaviek po údržbu s využitím OO princípov a vzorov so zameraním na čistú architektúru, škálovateľnosť a testovateľnosť.',
                        outcomes: ['OOP (Java)', 'SDLC', 'Návrhové vzory', 'UML', 'Jednotkové testy', 'Kvalita kódu', 'Refaktoring', 'Ladenie']
                    },
                    {
                        desc: 'Vývoj webových aplikácií od začiatku do konca vrátane frontendu, backendu a databázy (Node.js, RESTful API, EJS, MongoDB)',
                        learned: 'Postavil som ucelené full-stack webové aplikácie s Node.js na serveri, RESTful API, EJS na šablóny na strane servera a MongoDB na perzistenciu. Aplikácie som štruktúroval so správnym routovaním a autentifikáciou a riadil tok dát medzi klientom, serverom a databázou.',
                        outcomes: ['Node.js', 'Návrh RESTful API', 'Šablóny EJS', 'MongoDB', 'HTTP routovanie', 'Middleware', 'Základy autentifikácie a bezpečnosti']
                    },
                    {
                        desc: 'Tímový projekt riešiaci reálne problémy pomocou metodík vývoja softvéru',
                        learned: 'V tíme sme dodali softvérové riešenie pre skutočného klientskeho partnera s využitím inžinierskych metodík, komunikácie a projektového riadenia. Dodali sme prototyp lekárskeho portálu a vylepšovali ho na základe spätnej väzby.',
                        outcomes: ['Zber požiadaviek', 'Agilná dodávka', 'Tímová spolupráca', 'Správa verzií', 'Prototypovanie', 'Validácia', 'Komunikácia', 'Dokumentácia', 'Prezentácie']
                    },
                    {
                        desc: 'Pokročilé databázové koncepty, normalizácia, optimalizácia dotazov, bezpečnosť a systémy riadenia databáz (Microsoft SQL)',
                        learned: 'Skúmal som pokročilé relačné koncepty: normalizáciu, indexovanie, optimalizáciu dotazov a bezpečnosť. Zameral som sa na Microsoft SQL Server pri návrhu aj administrácii vrátane inštalácie a konfigurácie.',
                        outcomes: ['Návrh schémy', 'SQL dotazy', 'Normalizácia', 'Optimalizácia dotazov', 'Indexovanie', 'Administrácia SQL Servera', 'Bezpečnosť databáz', 'Zálohovanie a obnova']
                    },
                    {
                        desc: 'Techniky výskumu v informatike vrátane prehľadu literatúry a metodológie',
                        learned: 'Úvod do výskumných techník v informatike. Precvičil som si prehľady literatúry, formulovanie výskumných otázok a výber vhodných metodík pre empirické alebo teoretické štúdie.',
                        outcomes: ['Prehľad literatúry', 'Výskumné otázky', 'Kvalitatívne metódy', 'Kvantitatívne metódy', 'Kritické hodnotenie', 'Akademické písanie', 'Citovanie', 'Etika výskumu']
                    },
                    {
                        desc: 'Implementácia a analýza základných dátových štruktúr a algoritmov na efektívne riešenie problémov (Java)',
                        learned: 'Implementoval a analyzoval som základné dátové štruktúry a algoritmy v Jave na efektívne riešenie problémov a porovnával som časovú a priestorovú náročnosť pomocou Big O.',
                        outcomes: ['Dátové štruktúry (Java)', 'Triedenie', 'Vyhľadávanie', 'Analýza Big O', 'Návrh algoritmov', 'Optimalizácia', 'Rozklad problému', 'Programovanie s ohľadom na výkon']
                    }
                ]
            },
            {
                y: '3. ročník',
                courses: [
                    {
                        desc: 'Pokročilé programátorské techniky pre paralelné vykonávanie a synchronizáciu vo viacvláknových aplikáciách',
                        learned: 'Študoval som pokročilé techniky programovania viacvláknových a paralelných aplikácií, ktoré efektívne využívajú moderný hardvér. Prebrali sme synchronizáciu, súbehy (race conditions), uviaznutia (deadlocky) a návrh bezpečný voči vláknam pre spoľahlivé súbežné systémy.',
                        outcomes: ['Viacvláknovosť', 'Modely súbežnosti', 'Zámky a semafory', 'Predchádzanie súbehom', 'Riešenie uviaznutí', 'Návrh bezpečný voči vláknam', 'Profilovanie výkonu']
                    },
                    {
                        desc: 'Spoločné projekty so študentmi iných odborov na riešenie zložitých problémov',
                        learned: 'Pracoval som so študentmi iných odborov na riešení zložitých reálnych problémov agilným projektovým prístupom. Prispel som k prototypu pre klienta, v ktorom som prepájal informatiku s dizajnom a biznisovými vstupmi.',
                        outcomes: ['Medziodborová spolupráca', 'Agilné riadenie projektov', 'Rýchle prototypovanie', 'Komunikácia so zainteresovanými stranami', 'Vedenie a koordinácia']
                    },
                    {
                        desc: 'Algoritmy a štatistické modely, vďaka ktorým počítačové systémy plnia úlohy bez explicitných inštrukcií',
                        learned: 'Úvod do základných konceptov, algoritmov a pracovných postupov strojového učenia. Trénoval a vyhodnocoval som rôzne modely na dátových množinách vrátane experimentu, v ktorom model SVM dosiahol na zadanej úlohe 100 % presnosť.',
                        outcomes: ['Učenie s učiteľom', 'Príprava dát', 'Rozdelenie na trénovaciu, validačnú a testovaciu množinu', 'Vyhodnotenie modelov', 'SVM', 'Povedomie o preučení', 'Porovnávanie podľa metrík']
                    },
                    {
                        reportNote: 'Moje hodnotenie k tomuto modulu: register rizík, bezpečnostné politiky vrátane politiky BYOD a revidovaná bezpečnostná roadmapa pre malú britskú SaaS firmu.',
                        desc: 'Stratégie identifikácie, hodnotenia a zmierňovania rizík informačnej bezpečnosti v organizáciách',
                        learned: 'Zameral som sa na identifikáciu, hodnotenie a riadenie rizík informačnej bezpečnosti pri zosúladení technických opatrení s potrebami biznisu. Študoval som rámce hodnotenia rizík, bezpečnostné politiky a stratégie zmierňovania (v súlade s praxou, napr. NIST).',
                        outcomes: ['Hodnotenie rizík', 'Analýza hrozieb a zraniteľností', 'Bezpečnostné opatrenia', 'Plánovanie zmierňovania', 'Riadenie a politiky', 'Súlad a štandardy', 'Rámce v štýle NIST']
                    },
                    {
                        desc: 'Vytvorenie produktu s product-market fit v odbore, v ktorom sa študent vyzná',
                        learned: 'Produktovo zameraný modul na overovanie zhody problému a riešenia a iteráciu smerom k product-market fit vo zvolenej oblasti. Dôraz na experimenty, spätnú väzbu používateľov a rýchle iterácie.',
                        outcomes: ['Objavovanie zákazníkov', 'Validácia trhu', 'Návrh MVP', 'Lean experimenty', 'Pitching a storytelling']
                    },
                    {
                        desc: 'Pokročilé koncepty architektúry IoT, protokolov a aplikácií pre prepojené zariadenia',
                        learned: 'Prebrali sme architektúru IoT systémov, komunikačné protokoly a integráciu zariadení. Skúmal som zber údajov zo senzorov, návrh brán a bezpečný prenos do cloudu pre prepojené riešenia.',
                        outcomes: ['Protokoly IoT (MQTT/HTTP)', 'Integrácia senzorov', 'Základy mikrokontrolérov', 'Tok dát edge ↔ cloud', 'Dátové pipeline', 'Základy bezpečnosti IoT']
                    },
                    {
                        desc: 'Využitie techník AI na riešenie zložitých výpočtových a reálnych problémov',
                        learned: 'Uplatňoval som techniky AI, ako heuristické prehľadávanie, plánovanie a uvažovanie založené na znalostiach, na výpočtové aj reálne problémy. Dôraz na modelovanie problémov a výber vhodných stratégií.',
                        outcomes: ['Heuristické prehľadávanie', 'Modelovanie stavového priestoru', 'Splnenie obmedzení', 'Uvažovanie založené na pravidlách', 'Rozklad problému']
                    },
                    {
                        reportNote: 'Moja správa k tomuto modulu: útok na webovú aplikáciu v lokálnom laboratóriu a jej následné zabezpečenie a posúdenie súkromia troch mobilných aplikácií.',
                        desc: 'Praktické penetračné testovanie a zabezpečenie webových a mobilných aplikácií, vrátane analýzy bezpečnosti a súkromia dát v mobilných aplikáciách',
                        learned: 'Útočili sme na webovú stránku a mobilnú aplikáciu pomocou SQL injection, nahrávania škodlivých súborov, XSS a slovníkových útokov. Potom sme na základe vlastných zistení posilnili webovú aplikáciu aj webový server. Na záver sme analyzovali bezpečnosť a súkromie dát v mobilných aplikáciách.',
                        outcomes: ['SQL injection', 'Útoky cez nahrávanie súborov', 'XSS', 'Slovníkové útoky', 'Penetračné testovanie', 'Zabezpečenie webových aplikácií', 'Bezpečnosť webového servera', 'Bezpečnosť dát v mobilných aplikáciách', 'Analýza súkromia']
                    }
                ]
            },
            {
                y: '4. ročník · Záverečný ročník',
                courses: [
                    {status: 'Prebieha'},
                    {status: 'Prebieha'},
                    {status: 'Prebieha'},
                    {status: 'Prebieha'},
                    {status: 'Prebieha'}
                ]
            }
        ],

        VENTURES: [
            {
                role: 'Vývojár',
                status: 'Vo vývoji',
                biz: {
                    problem: 'Tréneri vedú svoje podnikanie v rozptýlených nástrojoch: rozvrh na jednom mieste, poznámky o pokroku inde, správy a platby ešte inde.',
                    users: 'Osobní tréneri a online kouči. Formované spolu s trénermi v Aberdeene a Bratislave. Vzniklo z nápadu v mojom trénerskom okolí.',
                    decisions: [
                        'Začať ako štíhla responzívna webová aplikácia, potom rýchla PC aplikácia, potom iOS a Android.',
                        'Nahrať knižnicu ukážok cvikov raz, aby tréneri zdieľali profesionálne videá namiesto vlastného natáčania.',
                        'Najprv hostovať a testovať na vlastnom serveri: interná alfa pred akoukoľvek betou.'
                    ],
                    outcome: ['Súkromne zdieľané s trénermi, ktorí ho práve testujú']
                },
                build: {
                    contribution: 'Programujem platformu aj server, na ktorom beží: plánovanie, sledovanie pokroku, tréningové plány, správy a platby.'
                },
                media: {alt: 'Záznam obrazovky CRM pre koučing Elev8'},
                links: [['Celá prípadová štúdia']]
            },
            {
                role: 'Viedol technický tím',
                status: 'Prototyp dodaný',
                biz: {
                    problem: 'Lekári potrebujú údaje o pacientoch, ktoré vedia rýchlo prečítať a využiť, aby sa rozhodovali lepšie a rýchlejšie.',
                    users: 'Lekári, prostredníctvom prototypu portálu pre HealthTech startup.',
                    decisions: ['Viedol som tím na technickej stope, kým startup formoval produkt.'],
                    outcome: ['Prototyp dodaný a neskôr prepracovaný; startup ho stále testuje a hľadá financovanie']
                },
                build: {
                    contribution: 'Viedol som tím, ktorý budoval technickú stránku prototypu lekárskeho portálu.'
                },
                media: {alt: 'Prototyp lekárskeho portálu pre Ikarians HealthTech'}
            }
        ],

        STACK_LAYERS: [
            {name: 'Strojový kód a teória', build: 'Turingove stroje, RAM stroje a automaty na FIIT.'},
            {name: 'Hardvér a logika', build: 'Sekvenčné logické obvody v Logisime (FIIT); mikrokontroléry a Arduino (RGU).'},
            {name: 'C a pamäť', build: 'Vlastný zreťazený zoznam a pole v C, simulácie RAM, pamäť spravovaná ručne (FIIT).'},
            {name: 'Operačné systémy', build: 'Procesy, virtualizácia, alokácia pamäte, skriptovanie OS, Bash a Docker (RGU).'},
            {name: 'Súbežnosť', build: 'Viacvláknová Java na FIIT aj RGU: paralelné vykonávanie a synchronizácia.'},
            {name: 'Bezpečnosť', build: 'Web and Mobile Security (penetračné testovanie a zabezpečenie); Information Risk and Security Management (RGU).'},
            {name: 'Dáta', build: 'Microsoft SQL, normalizácia a optimalizácia dotazov (RGU); MySQL, Supabase a Firebase vo vlastných projektoch.'},
            {name: 'Web a API', build: 'Node.js, REST API a MongoDB (RGU); React.'},
            {name: 'Cloud a infraštruktúra', build: 'AWS a vlastný server, na ktorom beží alfa Elev8.'},
            {name: 'AI a strojové učenie', build: 'Machine Learning a AI for Problem Solving (RGU); Natural Language Processing a Computer Vision v poslednom ročníku; vlastná CNN na detekciu rakoviny prsníka.'},
            {name: 'Produkt a biznis', build: 'Pirates Studies (product-market fit), Creative Design (dizajn zameraný na používateľa), Interdisciplinary Team Project a moje vlastné podniky.'}
        ],

        SIDE_PROJECTS: [
            {
                name: 'CNN na detekciu rakoviny prsníka',
                desc: 'Vlastná CNN, ktorá detekuje rakovinu prsníka vo vzorkách tkaniva lymfatických uzlín. Dosahuje 92 % presnosť a heatmapy Grad-CAM ukazujú, ktoré bunky ovplyvňujú každú predpoveď. Základný model bol trénovaný na 20 tisíc obrázkoch; teraz ho pretrénovávam so 180 tisíc ďalšími.',
                stack: ['Python', 'CNN', 'Hlboké učenie', 'Grad-CAM', 'Počítačové videnie'],
                zoom: {
                    label: 'Zobraziť výstup Grad-CAM',
                    title: 'Čo je Grad-CAM?',
                    text: 'Grad-CAM ukazuje, kam sa neurónová sieť pozerá, keď sa rozhoduje. Predikciu sleduje späť až do poslednej konvolučnej vrstvy a nad vstup vykreslí heatmapu: červená označuje oblasti, ktoré posunuli model smerom k „nádor“, modrá tie, ktoré takmer nezáležali. Vďaka tomu si overím, že CNN reaguje na skutočné bunky, a nie na farbenie alebo pozadie. Nižšie: tie isté výrezy tkaniva cez moju vlastnú CNN a dotrénovaný ResNet50.',
                    alt: 'Heatmapy Grad-CAM na výrezoch tkaniva lymfatických uzlín: porovnanie mojej vlastnej CNN s dotrénovaným ResNet50'
                }
            },
            {
                name: 'Sekvenčný logický obvod',
                desc: 'Keď viem, ako stroj rozhoduje od hradiel nahor, dokážem rozlíšiť ťažkú požiadavku od ľahkej.',
                stack: ['Logisim', 'Digitálna logika']
            },
            {
                name: 'Dátové štruktúry a simulácia RAM v C',
                desc: 'Pamäť stojí reálny čas a peniaze. Naučil som sa to tým, že som ju spravoval ručne.',
                stack: ['C', 'Zreťazený zoznam', 'Pole', 'Simulácia RAM']
            },
            {
                name: 'Self-hosted domáci server',
                desc: 'Server postavený zo starého notebooku. Beží na ňom Fedora Server s Docker Compose, spravuje a streamuje moju mediálnu knižnicu cez Jellyfin a je dostupný odkiaľkoľvek cez Cloudflare Tunnel, Tailscale a Caddy.'
            }
        ]
    }
};
