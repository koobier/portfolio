export type Lang = "pl" | "en";
export type T = { pl: string; en: string };

export const LINKS = {
  email: "kobierecky@gmail.com",
  linkedin: "https://www.linkedin.com/in/%C5%82ukasz-kobierecki/",
  github: "https://github.com/koobier",
  crosslab: "https://crosslab.pl/",
};

export const NAV: { href: string; label: T }[] = [
  { href: "/#prace", label: { pl: "Case studies", en: "Case studies" } },
  { href: "/#proces", label: { pl: "Jak pracuję", en: "How I work" } },
  { href: "/#o-mnie", label: { pl: "O mnie", en: "About" } },
  { href: "/#kontakt", label: { pl: "Kontakt", en: "Contact" } },
];

export const HERO = {
  first: "Łukasz",
  last: "Kobierecki",
  role: { pl: "UX/UI & Web Designer", en: "UX/UI & Web Designer" },
  statement: {
    pl: "Projektuję strony i interfejsy w Figmie, a potem sam je wdrażam. Zależy mi, żeby strona ładowała się szybko i żeby nikt nie musiał pytać, gdzie kliknąć.",
    en: "I design websites and interfaces in Figma, then ship them myself. I want the page to load fast and nobody to have to ask where to click.",
  },
  place: { pl: "Warszawa", en: "Warsaw" },
  ctaWork: { pl: "Case studies", en: "Case studies" },
  ctaContact: { pl: "Napisz do mnie", en: "Get in touch" },
  photoAlt: { pl: "Łukasz Kobierecki na tle ściany z piłkami do koszykówki", en: "Łukasz Kobierecki in front of a wall of basketballs" },
  hint: { pl: "Najedź na nazwisko", en: "Hover the name" },
};

export const MANIFESTO = {
  pl: "Każda strona zaczyna się u mnie od jednego pytania: co użytkownik ma zrobić w pierwszym ekranie? Potem szkic, Figma, kod i pomiar w Lighthouse.",
  en: "Every site I build starts with one question: what should the user do on the first screen? Then a sketch, Figma, code and a Lighthouse run.",
  accent: { pl: "w pierwszym ekranie?", en: "on the first screen?" },
};

export type Case = {
  slug: string;
  name: string;
  kind: T;
  summary: T;
  client: T;
  role: T;
  time?: T;
  stack: string[];
  url: string;
  urlLabel: string;
  /** shown next to the live link when the repository is private */
  codeNote?: T;
  /** public Figma file with the design process, opened on the Flow page */
  figma?: string;
  shot: string;
  /** width / height of `shot`, so it is never cropped */
  shotRatio: number;
  mobile: string;
  problem: T;
  goal: T;
  process?: { lofi: T; hifi: T; lofiImg: string; hifiImg: string };
  decision?: { title: T; body: T };
  solution: { title: T; body: T }[];
  results?: { value: string; label: T }[];
  resultsNote?: T;
  metricsInstead?: { name: T; why: T }[];
  /** replaces the "Under the hood" label when there is no code */
  techTitle?: T;
  tech: T[];
  system?: SystemInfo;
};

export type SystemModule = {
  title: T;
  who: T;
  body: T;
  points: T[];
  frame: "browser" | "tablet";
  /** clickable tour of a multi-screen tool; replaces imgs on screen */
  explorer?: { label: T; body: T; img: string }[];
  imgs: { src: string; ratio: number; alt: T; label?: string }[];
};

export type SystemInfo = {
  title: T;
  intro: T;
  flow: { title: T; body: T }[];
  modules: SystemModule[];
};

export const CASES: Case[] = [
  {
    slug: "poludniowa-basket-liga",
    name: "Południowa Basket Liga",
    kind: { pl: "Projekt dla klienta", en: "Client project" },
    summary: {
      pl: "Nie sama strona, tylko system ligowy. Stolik na tablecie zapisuje mecz akcja po akcji, organizator zatwierdza wynik w panelu, a tabela, liderzy i profile zawodników na stronie przeliczają się same.",
      en: "Not just a website: a league system. A courtside tablet logs every play, the organiser approves the result in an admin panel, and the standings, leaders and player profiles on the site recalculate themselves.",
    },
    client: { pl: "Amatorska liga koszykówki, Góra Kalwaria", en: "Amateur basketball league, Góra Kalwaria" },
    role: { pl: "UX, UI, development (strona, panel, stolik, baza), grafiki", en: "UX, UI, development (site, admin, scorer’s table, database), graphics" },
    time: { pl: "2 tygodnie", en: "2 weeks" },
    stack: ["Astro", "Supabase", "PostgreSQL", "Resend", "Cloudflare", "OVH"],
    url: "https://poludniowabasketliga.com/",
    urlLabel: "poludniowabasketliga.com",
    figma: "https://www.figma.com/design/8J9udUKs8H5cK4Wf3roRow?node-id=0-1",
    codeNote: { pl: "Kod prywatny, pokażę na rozmowie", en: "Private code, happy to show it in an interview" },
    shot: "/img/liga-shot.jpg",
    shotRatio: 1600 / 836,
    mobile: "/img/liga-mobile.jpg",
    problem: {
      pl: "Liga startowała od zera i potrzebowała więcej niż wizytówki: zapisów drużyn, terminarza, wyników i statystyk z każdego meczu. Bez systemu skończyłoby się na kartce przy stoliku sędziowskim, arkuszu i przepisywaniu liczb do Messengera po każdej kolejce.",
      en: "The league started from zero and needed more than a brochure site: team sign-ups, a schedule, results and stats from every game. Without a system it would have ended up as a paper sheet at the scorer’s table, a spreadsheet and retyping numbers into Messenger after every round.",
    },
    goal: {
      pl: "Jedno źródło danych na cały sezon. Statystyki wpisane raz, przy stoliku w trakcie meczu, a potem widoczne wszędzie, gdzie są potrzebne: w tabeli, w rankingu liderów, na profilu zawodnika i w protokole meczu.",
      en: "One source of data for the whole season. Stats entered once, at the scorer’s table during the game, then shown wherever they are needed: in the standings, the leaders ranking, player profiles and the game sheet.",
    },
    process: {
      lofi: {
        pl: "Układ bez kolorów i zdjęć. Jedno pytanie: co zawodnik musi zobaczyć w pierwszym ekranie i gdzie kliknie, żeby zapisać drużynę.",
        en: "Layout with no colour or photos. One question: what must a player see on the first screen, and where do they click to sign up a team?",
      },
      hifi: {
        pl: "Na ten sam układ wchodzą zdjęcie z hali, granat i pomarańcz ligi oraz ciężki krój nagłówków. Struktura się nie zmienia, zmienia się charakter.",
        en: "The same layout gets a court photo, the league’s navy and orange and a heavy headline face. The structure stays; the character changes.",
      },
      lofiImg: "/img/liga-lofi.jpg",
      hifiImg: "/img/liga-hifi.jpg",
    },
    decision: {
      title: { pl: "Stolik nie publikuje sam", en: "The table doesn’t publish on its own" },
      body: {
        pl: "Mecz ze stolika trafia najpierw do panelu jako „do zatwierdzenia”. Dopiero gdy organizator go zatwierdzi, wynik wchodzi do tabeli, liderów i profili. Pomyłka przy stoliku w trakcie meczu nie zmienia od razu tabeli, którą widzi cała liga.",
        en: "A game from the scorer’s table first lands in the admin panel as “awaiting approval”. Only once the organiser approves it does the result reach the standings, leaders and profiles. A slip at the table mid-game doesn’t change the table the whole league sees.",
      },
    },
    solution: [
      {
        title: { pl: "Akcja wpisana raz", en: "A play entered once" },
        body: {
          pl: "Stolik zapisuje akcje, organizator zatwierdza mecz, a tabela, liderzy i statystyki zawodników przeliczają się same. Nikt nie liczy punktów w arkuszu.",
          en: "The table logs plays, the organiser approves the game, and the standings, leaders and player stats recalculate themselves. Nobody adds up points in a spreadsheet.",
        },
      },
      {
        title: { pl: "Dwa wejścia do ligi", en: "Two ways into the league" },
        body: {
          pl: "Drużyna zgłasza się przez formularz. Kto nie ma ekipy, klika „Szukam drużyny” i też trafia do organizatora.",
          en: "A team signs up through a form. Players without a team click “Looking for a team” and reach the organiser too.",
        },
      },
      {
        title: { pl: "Sezon w pierwszym ekranie", en: "The season on the first screen" },
        body: {
          pl: "Odliczanie do startu, koniec zapisów, pierwszy mecz, dzień i hala. Cztery odpowiedzi, zanim ktoś zdąży zapytać na Messengerze.",
          en: "Countdown, sign-up deadline, first game, day and venue. Four answers before anyone asks on Messenger.",
        },
      },
      {
        title: { pl: "Grafiki w tym samym stylu", en: "Graphics in the same style" },
        body: {
          pl: "Zapowiedź i wyniki kolejki, MVP, nabór drużyn i okładka fanpage’a. Strona i social media wyglądają jak jedna liga.",
          en: "Round previews and results, MVP, team recruitment and a page cover. The site and social media look like one league.",
        },
      },
    ],
    results: [
      { value: "96", label: { pl: "Lighthouse, wydajność na telefonie", en: "Lighthouse performance, mobile" } },
      { value: "2,6 s", label: { pl: "LCP na telefonie", en: "LCP on mobile" } },
      { value: "100", label: { pl: "Dostępność i SEO", en: "Accessibility and SEO" } },
      { value: "2 tyg.", label: { pl: "od szkicu do wdrożenia", en: "from sketch to launch" } },
    ],
    resultsNote: {
      pl: "Lighthouse 12, tryb mobilny, mediana z trzech pomiarów strony głównej, 18.12.2026.",
      en: "Lighthouse 12, mobile mode, median of three runs on the home page, 18 Dec 2026.",
    },
    tech: [
      {
        pl: "Strona, panel i stolik korzystają z jednej bazy w Supabase (PostgreSQL). Nie ma osobnych arkuszy ani kopii danych do pilnowania.",
        en: "The site, the admin panel and the scorer’s table share one Supabase (PostgreSQL) database. No separate spreadsheets or copies of the data to keep in sync.",
      },
      {
        pl: "Astro generuje lekkie strony, a dane ligi (drużyny, mecze, statystyki) siedzą w Supabase, czyli w PostgreSQL.",
        en: "Astro renders lightweight pages; league data (teams, games, stats) lives in Supabase, i.e. PostgreSQL.",
      },
      {
        pl: "Tabela i liderzy nie są wpisywane ręcznie. Wynikają z wyników meczów zapisanych w bazie.",
        en: "Standings and leaders are never typed in by hand. They are derived from game results stored in the database.",
      },
      { pl: "Maile z formularzy wysyła Resend. Wdrożenie: Cloudflare i OVH.", en: "Form emails go out through Resend. Deployed on Cloudflare and OVH." },
    ],
    system: {
      title: { pl: "To nie strona. To system ligi.", en: "Not a website. A league system." },
      intro: {
        pl: "W dwa tygodnie powstały cztery części, które pracują na tych samych danych: stolik meczowy na tablet, panel organizatora, logowanie i publiczna strona ligi. Do tego baza danych i grafiki do social mediów.",
        en: "In two weeks I built four parts that work on the same data: a scorer’s table for a tablet, an organiser panel, sign-in and the public league site. Plus the database and social media graphics.",
      },
      flow: [
        {
          title: { pl: "Stolik", en: "Scorer’s table" },
          body: { pl: "Osoba przy stoliku zapisuje na tablecie każdą akcję: punkty, pudła, zbiórki, asysty, faule.", en: "The person at the table logs every play on a tablet: points, misses, rebounds, assists, fouls." },
        },
        {
          title: { pl: "Panel", en: "Admin panel" },
          body: { pl: "Mecz trafia do panelu jako „do zatwierdzenia”. Organizator sprawdza protokół i zatwierdza wynik.", en: "The game lands in the panel as “awaiting approval”. The organiser checks the sheet and approves the result." },
        },
        {
          title: { pl: "Baza", en: "Database" },
          body: { pl: "Zatwierdzony mecz zostaje w Supabase. Z tych samych danych liczą się tabela, średnie i rekordy.", en: "The approved game is stored in Supabase. Standings, averages and records are all computed from the same data." },
        },
        {
          title: { pl: "Strona", en: "Website" },
          body: { pl: "Na stronie pojawiają się wynik z kwartami, MVP meczu, tabela, liderzy i profile zawodników.", en: "The site shows the score by quarter, game MVP, standings, leaders and player profiles." },
        },
      ],
      modules: [
        {
          title: { pl: "Stolik meczowy", en: "Scorer’s table" },
          who: { pl: "Dla osoby przy stoliku sędziowskim, na tablecie", en: "For the scorer, on a tablet" },
          body: {
            pl: "Najtrudniejszy ekran w projekcie. Ktoś w hali, w trakcie meczu, ma w kilka sekund dopisać akcję właściwemu zawodnikowi. Dlatego duże przyciski, kolory drużyn i dwie drogi: najpierw zawodnik, potem akcja, albo odwrotnie.",
            en: "The hardest screen in the project. Someone in a noisy gym, mid-game, has a few seconds to log a play to the right player. Hence big buttons, team colours and two paths: player first, then action, or the other way round.",
          },
          points: [
            { pl: "Zegar, kwarta, czasy do wykorzystania i faule drużyny na górze ekranu", en: "Clock, quarter, timeouts left and team fouls at the top" },
            { pl: "Piątka na boisku i ławka obu drużyn, zmiany jednym przyciskiem", en: "Both teams’ five on court and bench, substitutions in one tap" },
            { pl: "+1, +2, +3, pudła, zbiórka, asysta, przechwyt, blok, strata, faul i faul techniczny", en: "+1, +2, +3, misses, rebound, assist, steal, block, turnover, foul and technical foul" },
            { pl: "Gotowe kombinacje: dobitka (zbiórka i celny za 2) oraz blok ze zbiórką", en: "Combos: putback (rebound plus a made 2) and block plus rebound" },
            { pl: "Protokół na żywo zapisywany w bazie, z cofnięciem ostatniego wpisu", en: "Live play-by-play saved to the database, with undo for the last entry" },
            { pl: "Lista kolejek ze statusem każdego meczu", en: "Rounds list with the status of every game" },
          ],
          frame: "tablet",
          imgs: [
            { src: "/img/liga-sys-stolik-mecz.jpg", ratio: 1600 / 798, alt: { pl: "Stolik meczowy w trakcie meczu", en: "Scorer’s table during a game" } },
            { src: "/img/liga-sys-stolik-lista.jpg", ratio: 1600 / 796, alt: { pl: "Stolik: lista meczów kolejki", en: "Scorer’s table: games in a round" } },
          ],
        },
        {
          title: { pl: "Panel organizatora", en: "Organiser panel" },
          who: { pl: "Dla organizatora ligi", en: "For the league organiser" },
          body: {
            pl: "Dziesięć sekcji, w których organizator prowadzi cały sezon bez arkusza i bez programisty. Każdy ekran mówi na górze, na którym sezonie pracujesz i co się stanie po kliknięciu.",
            en: "Ten sections in which the organiser runs the whole season with no spreadsheet and no developer. Every screen says at the top which season you are working on and what a click will do.",
          },
          points: [
            { pl: "Skrzynka: formularze ze strony i maile na adres ligi w jednym miejscu, z zakładkami zgłoszenia, sponsorzy, e-maile i archiwum", en: "Inbox: site forms and emails to the league address in one place, with tabs for sign-ups, sponsors, emails and archive" },
            { pl: "Zgłoszenia drużyn i wolnych agentów. „Dodaj do sezonu” zakłada drużynę i zawodników razem z ich zgodami", en: "Team and free-agent sign-ups. “Add to season” creates the team and its players together with their consents" },
            { pl: "Ustawienia: dwa konta. Konto organizatora otwiera panel, konto stolika otwiera stolik na tablecie", en: "Settings: two accounts. The organiser account opens the panel, the table account opens the scorer’s table" },
            { pl: "Na zrzutach są dane sezonu pokazowego (Sezon 0)", en: "Screenshots show demo season data (Season 0)" },
          ],
          explorer: [
            {
              label: { pl: "Pulpit", en: "Dashboard" },
              body: { pl: "Liczniki tego, co czeka na decyzję: nowe zgłoszenia, wolni agenci, mecze ze stolika do zatwierdzenia i nieprzeczytane wiadomości. Obok start sezonu rozpisany na sześć kroków.", en: "Counters for what needs a decision: new sign-ups, free agents, games from the table awaiting approval and unread messages. Next to them, the season start split into six steps." },
              img: "/img/liga-adm-pulpit.jpg",
            },
            {
              label: { pl: "Wyniki meczów", en: "Results" },
              body: { pl: "Mecze ze stolika czekają tu na sprawdzenie i trafiają na stronę dopiero po publikacji. Opublikowany wynik, statystyki i MVP można później poprawić.", en: "Games from the table wait here for review and only reach the site once published. A published score, stats and MVP can still be corrected." },
              img: "/img/liga-adm-wyniki.jpg",
            },
            {
              label: { pl: "Drużyny", en: "Teams" },
              body: { pl: "Karta każdej drużyny ze statusem wpisowego, liczbą braków do poprawy i wyróżnieniami. Drużyna przychodzi ze zgłoszenia albo dodaje się ją ręcznie, z nazwą i kolorem.", en: "A card per team with entry-fee status, items to fix and awards. Teams come from a sign-up or are added by hand, with a name and a colour." },
              img: "/img/liga-adm-druzyny.jpg",
            },
            {
              label: { pl: "Zawodnicy", en: "Players" },
              body: { pl: "Wyszukiwarka po imieniu, drużynie i numerze. Kolumna „Braki” od razu pokazuje, czego brakuje w profilu: zgody RODO, zdjęcia albo daty urodzenia.", en: "Search by name, team and number. The “Missing” column shows at a glance what a profile lacks: GDPR consent, a photo or a date of birth." },
              img: "/img/liga-adm-zawodnicy.jpg",
            },
            {
              label: { pl: "Terminarz", en: "Schedule" },
              body: { pl: "Data i godzina zmieniają się od razu, także w opublikowanym terminarzu. Mecze dodaje się pojedynczo albo cały sezon naraz z generatora.", en: "Dates and times update immediately, even in a published schedule. Games are added one by one or a whole season at once with the generator." },
              img: "/img/liga-adm-terminarz.jpg",
            },
            {
              label: { pl: "Galeria", en: "Gallery" },
              body: { pl: "Zdjęcia przeciąga się do całej kolejki albo konkretnego meczu, wiele naraz. Duże pliki zmniejszają się automatycznie, a zdjęcia pojawiają się w galerii i przy meczach.", en: "Photos are dragged onto a whole round or a single game, many at once. Large files are resized automatically and show up in the gallery and next to games." },
              img: "/img/liga-adm-galeria.jpg",
            },
            {
              label: { pl: "Sezony", en: "Seasons" },
              body: { pl: "Każdy sezon ma status: na stronie, roboczy, dane pokazowe. Dane pokazowe usuwa się jednym przyciskiem, a po sezonie wybiera wyróżnienia, które dają tarcze na profilach.", en: "Each season has a status: live, draft, demo data. Demo data goes with one button, and after the season the organiser picks the awards that put badges on profiles." },
              img: "/img/liga-adm-sezony.jpg",
            },
          ],
          frame: "browser",
          imgs: [{ src: "/img/liga-sys-admin.jpg", ratio: 1600 / 798, alt: { pl: "Panel organizatora, pulpit", en: "Organiser panel dashboard" }, label: "poludniowabasketliga.com/admin" }],
        },
        {
          title: { pl: "Logowanie", en: "Sign-in" },
          who: { pl: "Dla organizatora i stolika", en: "For the organiser and the scorer" },
          body: {
            pl: "Jedno logowanie dla wszystkich. Konto organizatora otwiera panel, a konto stolika od razu stolik na tablecie. Z panelu jest przejście do stolika i z powrotem.",
            en: "One sign-in for everyone. The organiser account opens the panel; the table account goes straight to the scorer’s table on the tablet. The panel and the table link to each other.",
          },
          points: [
            { pl: "Przypomnienie hasła", en: "Password reset" },
            { pl: "Komunikat po wylogowaniu", en: "Confirmation after signing out" },
          ],
          frame: "browser",
          imgs: [{ src: "/img/liga-sys-login.jpg", ratio: 1600 / 793, alt: { pl: "Ekran logowania", en: "Sign-in screen" }, label: "poludniowabasketliga.com/logowanie" }],
        },
        {
          title: { pl: "Strona ligi", en: "League website" },
          who: { pl: "Dla zawodników, drużyn i kibiców", en: "For players, teams and fans" },
          body: {
            pl: "Wszystko, co zawodnik sprawdza po meczu, liczy się z danych ze stolika. Nikt tego nie przepisuje.",
            en: "Everything a player checks after a game is computed from the scorer’s table data. Nobody retypes it.",
          },
          points: [
            { pl: "Tabela: 2 pkt za zwycięstwo, 1 za porażkę, 0 za walkower, przy równych punktach decyduje różnica koszy", en: "Standings: 2 points for a win, 1 for a loss, 0 for a forfeit; ties broken by point difference" },
            { pl: "Strona meczu: wynik, kwarty, MVP i pełne statystyki zawodników (2P, 3P, rzuty wolne, zbiórki, asysty, przechwyty, bloki, straty, faule)", en: "Game page: score, quarters, MVP and full box score (2P, 3P, free throws, rebounds, assists, steals, blocks, turnovers, fouls)" },
            { pl: "Liderzy w punktach, zbiórkach, asystach i przechwytach, jako średnia na mecz albo suma", en: "Leaders in points, rebounds, assists and steals, per game or totals" },
            { pl: "Profil zawodnika: średnie, rekord punktów i statystyki mecz po meczu", en: "Player profile: averages, scoring record and game-by-game stats" },
            { pl: "Tarcze, czyli wyróżnienia za sezon widoczne na profilu zawodnika i drużyny", en: "Badges: season awards shown on player and team profiles" },
            { pl: "Zgłoszenie drużyny z logo i składem 8–15 osób albo zapis jako wolny agent", en: "Team sign-up with logo and an 8–15 player roster, or sign up as a free agent" },
          ],
          frame: "browser",
          imgs: [
            { src: "/img/liga-sys-mecz.jpg", ratio: 1.6, alt: { pl: "Strona meczu z kwartami i MVP", en: "Game page with quarters and MVP" }, label: "/mecze" },
            { src: "/img/liga-sys-liderzy.jpg", ratio: 1.6, alt: { pl: "Ranking liderów", en: "Leaders ranking" }, label: "/liderzy" },
            { src: "/img/liga-sys-tabela.jpg", ratio: 1.6, alt: { pl: "Tabela ligi", en: "League standings" }, label: "/tabela" },
            { src: "/img/liga-sys-zawodnik.jpg", ratio: 1.6, alt: { pl: "Profil zawodnika", en: "Player profile" }, label: "/zawodnicy" },
          ],
        },
      ],
    },
  },
  {
    slug: "patrycja-kobierecka",
    name: "Patrycja Kobierecka",
    kind: { pl: "Projekt dla klientki", en: "Client project" },
    summary: {
      pl: "Portfolio konsultantki marketingu, która pracuje z markami z Polski i z zagranicy. Po angielsku, zaprojektowane w Figmie i wdrożone we Framerze.",
      en: "A portfolio for a marketing consultant who works with brands in Poland and abroad. In English, designed in Figma and built in Framer.",
    },
    client: { pl: "Patrycja Kobierecka-Nava, konsultantka marketingu", en: "Patrycja Kobierecka-Nava, marketing consultant" },
    role: { pl: "UX/UI, wdrożenie we Framerze", en: "UX/UI, Framer build" },
    stack: ["Figma", "Framer"],
    url: "https://patrycjakobierecka.framer.website/",
    urlLabel: "patrycjakobierecka.framer.website",
    shot: "/img/patrycja-shot.jpg",
    shotRatio: 1600 / 1000,
    mobile: "/img/patrycja-mobile.jpg",
    problem: {
      pl: "Social media, e-mail marketing, strony, SEO i teksty: jedna osoba, pięć usług. Bez wyraźnej struktury odwiedzający widzi długą listę i nie wie, z kim ma do czynienia ani od czego zacząć.",
      en: "Social media, email marketing, websites, SEO and writing: one person, five services. Without a clear structure, a visitor sees a long list and can’t tell who this is or where to start.",
    },
    goal: {
      pl: "Pierwszy ekran mówi, kim jest Patrycja i w czym pomaga. Dalej można obejrzeć prace, sprawdzić usługi i napisać.",
      en: "The first screen says who Patrycja is and how she helps. From there you can see the work, check the services and get in touch.",
    },
    decision: {
      title: { pl: "Najpierw osoba, potem oferta", en: "The person first, then the offer" },
      body: {
        pl: "Konsultantkę wybiera się inaczej niż produkt: najpierw trzeba wiedzieć, z kim się rozmawia. Dlatego zdjęcie, imię i rola stoją w pierwszym ekranie obok hasła, a usługi pojawiają się dopiero po „About Me” i pracach.",
        en: "You don’t pick a consultant the way you pick a product: first you want to know who you’re talking to. So the photo, name and role share the first screen with the headline, and the services come only after “About Me” and the work.",
      },
    },
    solution: [
      { title: { pl: "Prace w czterech grupach", en: "Work in four groups" }, body: { pl: "Content design, copywriting, projekty marketingowe oraz projekty ze studiów i własne. Każda grupa ma osobną podstronę.", en: "Content design, copywriting, marketing projects, and university and personal projects. Each group has its own page." } },
      { title: { pl: "Pięć usług, jeden układ", en: "Five services, one layout" }, body: { pl: "Każda usługa ma nazwę, jedno zdanie obietnicy i krótki opis, więc łatwo je porównać.", en: "Every service has a name, a one-line promise and a short description, so they are easy to compare." } },
      { title: { pl: "Kontakt zawsze pod ręką", en: "Contact always at hand" }, body: { pl: "Na komputerze przycisk „Get in touch” jest w menu, a strona główna kończy się formularzem.", en: "On desktop the “Get in touch” button sits in the menu, and the home page ends with a form." } },
      { title: { pl: "Jeden mocny kolor", en: "One strong colour" }, body: { pl: "Czerwień, białe karty i szeryfowe nagłówki z kursywą. Charakter marki widać od razu, a tekst zostaje czytelny.", en: "Red, white cards and serif headlines with italics. The brand’s character shows at once and the text stays readable." } },
    ],
    techTitle: { pl: "Wdrożenie", en: "Build" },
    tech: [
      { pl: "Projekt w Figmie, wdrożenie we Framerze.", en: "Designed in Figma, built in Framer." },
      { pl: "Na telefonie karty układają się jedna pod drugą, a menu chowa się pod jednym przyciskiem.", en: "On mobile the cards stack and the menu folds into a single button." },
    ],
  },
  {
    slug: "crosslab",
    name: "CROSSLAB",
    kind: { pl: "Moja marka", en: "My own brand" },
    summary: {
      pl: "Strony, systemy i grafiki dla firm, marek osobistych i klubów sportowych. Moja marka, oferta i strona, która tę ofertę sprzedaje.",
      en: "Websites, systems and graphics for businesses, personal brands and sports clubs. My own brand, its offer and the site that sells it.",
    },
    client: { pl: "Moja marka", en: "My own brand" },
    role: { pl: "Marka, UX/UI, front-end, oferta", en: "Brand, UX/UI, front-end, offer" },
    stack: ["Next.js", "React", "Tailwind", "Supabase", "Resend", "Cloudflare"],
    url: "https://crosslab.pl/",
    urlLabel: "crosslab.pl",
    figma: "https://www.figma.com/design/9M9iAftzFhlUIKQ6ESvwgx?node-id=1-30",
    shot: "/img/crosslab-shot.jpg",
    shotRatio: 1600 / 835,
    mobile: "/img/crosslab-mobile.jpg",
    problem: {
      pl: "Pod jedną marką mieszczą się strony, systemy, grafiki i nakładki na transmisje, a odbiorcą może być firma, marka osobista albo klub. Każdy z nich musi szybko znaleźć coś dla siebie.",
      en: "One brand covers websites, systems, graphics and stream overlays, and the visitor may be a business, a personal brand or a club. Each of them has to find their part quickly.",
    },
    goal: {
      pl: "Pierwszy ekran mówi, co robię i dla kogo. Dalej są realizacje, cztery usługi i proces, a na końcu krótki formularz wyceny.",
      en: "The first screen says what I do and for whom. Then come the projects, four services and the process, and a short quote form at the end.",
    },
    solution: [
      { title: { pl: "Identyfikacja i UI", en: "Identity and UI" }, body: { pl: "Znak, kolory i interfejs całej strony. Motyw zaznaczonej ramki z hero pokazuje od razu, że to praca projektanta.", en: "The mark, the colours and the UI of the whole site. The selection frame in the hero shows right away that this is design work." } },
      { title: { pl: "Realizacje na początku", en: "Projects first" }, body: { pl: "Zaraz pod pierwszym ekranem są cztery strony, każda ze stackiem i linkiem.", en: "Four websites sit right below the first screen, each with its stack and a link." } },
      { title: { pl: "Formularz wyceny", en: "Quote form" }, body: { pl: "Wybierasz, czego potrzebujesz, i ustawiasz budżet suwakiem. Możesz też zaznaczyć „Jeszcze nie wiem”.", en: "You pick what you need and set the budget with a slider. “I don’t know yet” is an option too." } },
      { title: { pl: "Dwa języki i dwa motywy", en: "Two languages, two themes" }, body: { pl: "Strona działa po polsku i angielsku, w jasnym i ciemnym motywie.", en: "The site works in Polish and English, in light and dark themes." } },
    ],
    tech: [
      { pl: "Next.js, React i Tailwind, do tego Supabase i Resend.", en: "Next.js, React and Tailwind, plus Supabase and Resend." },
      { pl: "Wdrożenie: Cloudflare.", en: "Deployed on Cloudflare." },
    ],
  },
  {
    slug: "apex-gym",
    name: "Apex Gym",
    kind: { pl: "Projekt koncepcyjny", en: "Concept project" },
    summary: {
      pl: "Strona fikcyjnej sieci siłowni 24/7, która ma zamieniać odwiedzających w klientów. Klient jest wymyślony, więc nie ma tu wyników sprzedaży. Są decyzje i ich powody.",
      en: "A site for a fictional 24/7 gym chain built to turn visitors into members. The client is made up, so there are no sales figures here. There are decisions and the reasons behind them.",
    },
    client: { pl: "Fikcyjny, projekt koncepcyjny", en: "Fictional, concept project" },
    role: { pl: "UX, UI, development", en: "UX, UI, development" },
    time: { pl: "10–14 dni", en: "10–14 days" },
    stack: ["HTML", "CSS", "JavaScript", "Cloudflare Workers"],
    url: "https://apex-gym.kobierecky.workers.dev/",
    urlLabel: "apex-gym.kobierecky.workers.dev",
    shot: "/img/apex.jpg",
    shotRatio: 1440 / 900,
    mobile: "/img/apex-mobile.jpg",
    problem: {
      pl: "Strony sieci siłowni wyglądają podobnie i często chowają cennik za formularzem albo telefonem. Kto porównuje kluby wieczorem na telefonie, zamyka kartę, zanim dowie się, ile zapłaci.",
      en: "Gym chain websites look alike and often hide prices behind a form or a phone call. People comparing gyms on their phone at night close the tab before they learn the price.",
    },
    goal: {
      pl: "Najkrótsza droga od wejścia na stronę do kupionego karnetu, bez dzwonienia i bez wizyty w recepcji.",
      en: "The shortest path from landing on the site to a bought membership, with no calls and no front-desk visit.",
    },
    process: {
      lofi: {
        pl: "Jedna oś na środku ekranu: hasło, jedno zdanie o tym, co wyróżnia sieć, i dwa wyjścia. Kupić karnet od razu albo najpierw sprawdzić najbliższy klub.",
        en: "One axis down the middle: a headline, one sentence on what sets the chain apart, and two exits. Buy a pass now, or check the nearest club first.",
      },
      hifi: {
        pl: "Przyciemnione zdjęcie z sali, bardzo duży krój nagłówków i jeden limonkowy akcent: na obietnicy i na głównym przycisku. Reszta w bieli i szarości, żeby oko szło tylko tam.",
        en: "A darkened gym photo, very large headline type and a single lime accent on the promise and the main button. Everything else in white and grey, so the eye goes only there.",
      },
      lofiImg: "/img/apex-lofi.jpg",
      hifiImg: "/img/apex-hifi.jpg",
    },
    decision: {
      title: { pl: "Cena w przycisku, zniżki pod nim", en: "Price in the button, discounts below" },
      body: {
        pl: "Przed zakupem każdy pyta „ile?”. Dlatego przycisk od razu mówi „od 119 zł”, a pod nim stoją zniżki dla studentów i seniorów oraz MultiSport bez dopłat. Odpowiedź pada, zanim ktoś zamknie kartę.",
        en: "Before buying, everyone asks “how much?”. So the button says “from 119 zł” straight away, with student, senior and MultiSport discounts right below. The answer lands before anyone closes the tab.",
      },
    },
    solution: [
      {
        title: { pl: "Ceny, które liczą się same", en: "Prices that calculate themselves" },
        body: {
          pl: "Po wybraniu zniżki cena karnetu przelicza się na oczach klienta. Nikt nie liczy procentów w głowie.",
          en: "Pick a discount and the price updates in front of you. Nobody does percentages in their head.",
        },
      },
      {
        title: { pl: "Zakup online z kodem QR", en: "Online purchase with a QR code" },
        body: {
          pl: "Karnet kupuje się na stronie, a kod QR do wejścia przychodzi od razu. Od decyzji do treningu bez rozmowy z kimkolwiek.",
          en: "You buy the pass on the site and the QR entry code arrives at once. From decision to first workout without talking to anyone.",
        },
      },
      {
        title: { pl: "Strefa klubowicza", en: "Member area" },
        body: {
          pl: "Plan treningowy i pomiary w jednym miejscu. Klient ma powód, żeby wracać na stronę, a nie tylko na salę.",
          en: "Workout plan and measurements in one place. A reason to come back to the site, not just the gym floor.",
        },
      },
      {
        title: { pl: "Pięć klubów w pierwszym ekranie", en: "Five clubs on the first screen" },
        body: {
          pl: "Miasta są w zdaniu pod hasłem, a drugi przycisk „Znajdź klub” prowadzi tych, którzy najpierw sprawdzają dojazd.",
          en: "The cities sit in the line under the headline, and a second “Find a club” button serves people who check the commute first.",
        },
      },
    ],
    metricsInstead: [
      { name: { pl: "Zakupy online", en: "Online purchases" }, why: { pl: "Ile odwiedzin kończy się kupionym karnetem. Główna liczba.", en: "How many visits end in a bought pass. The main number." } },
      { name: { pl: "Kliknięcia „Kup karnet”", en: "“Buy a pass” clicks" }, why: { pl: "Czy cena w przycisku zachęca, czy odstrasza.", en: "Whether the price in the button pulls or repels." } },
      { name: { pl: "Karnety ze zniżką", en: "Discounted passes" }, why: { pl: "Czy zniżki pod przyciskiem przyciągają studentów i seniorów.", en: "Whether the discounts reach students and seniors." } },
      { name: { pl: "Powroty do strefy", en: "Member area returns" }, why: { pl: "Ilu klientów wraca do planu i pomiarów.", en: "How many members come back to their plan." } },
    ],
    tech: [
      {
        pl: "Bez frameworka: czysty HTML, CSS i JavaScript.",
        en: "No framework: plain HTML, CSS and JavaScript.",
      },
      {
        pl: "Przeliczanie ceny po wybraniu zniżki działa w czystym JavaScripcie, w przeglądarce.",
        en: "The price recalculation after picking a discount runs in vanilla JavaScript, in the browser.",
      },
      { pl: "Wdrożenie: Cloudflare Workers.", en: "Deployed on Cloudflare Workers." },
    ],
  },
];

export const WORK = {
  title: { pl: "Case studies", en: "Case studies" },
  lead: {
    pl: "Cztery projekty, każdy od szkicu do wdrożenia. W środku: problem, decyzje, kod i liczby.",
    en: "Four projects, each from sketch to launch. Inside: the problem, the decisions, the code and the numbers.",
  },
  open: { pl: "Czytaj case study", en: "Read case study" },
};

export const PROCESS = {
  title: { pl: "Jak pracuję", en: "How I work" },
  steps: [
    {
      n: "01",
      title: { pl: "Pytanie", en: "The question" },
      body: {
        pl: "Co użytkownik ma zrobić w pierwszym ekranie? Zanim cokolwiek narysuję, zapisuję odpowiedź jednym zdaniem. Jeśli się nie da, problem nie jest jeszcze zrozumiany.",
        en: "What should the user do on the first screen? Before I draw anything, I write the answer in one sentence. If I can’t, I don’t understand the problem yet.",
      },
    },
    {
      n: "02",
      title: { pl: "Szkic, potem Figma", en: "Sketch, then Figma" },
      body: {
        pl: "Najpierw lo-fi bez kolorów, żeby sprawdzić samą strukturę. Potem hi-fi w Figmie. Struktura zostaje, dochodzi charakter.",
        en: "Lo-fi first, no colour, to test the structure alone. Then hi-fi in Figma. The structure stays; character comes in.",
      },
    },
    {
      n: "03",
      title: { pl: "Kod i pomiar", en: "Code and measure" },
      body: {
        pl: "Piszę w React, Next.js albo Astro, z Tailwindem i TypeScriptem. Wdrażam na Cloudflare i sprawdzam w Lighthouse na telefonie, nie tylko na laptopie.",
        en: "I build in React, Next.js or Astro, with Tailwind and TypeScript. I ship to Cloudflare and test in Lighthouse on mobile, not just on a laptop.",
      },
    },
  ],
};

export const SKILLS: { group: T; items: string[] }[] = [
  { group: { pl: "Projektowanie", en: "Design" }, items: ["Figma", "UX/UI", "UX writing", "Framer"] },
  { group: { pl: "Front-end", en: "Front-end" }, items: ["React", "Next.js", "TypeScript", "JavaScript", "Astro", "Tailwind", "HTML", "CSS", "Framer Motion"] },
  { group: { pl: "Dane", en: "Data" }, items: ["Supabase", "PostgreSQL", "PHP", "MySQL"] },
  { group: { pl: "Narzędzia", en: "Tooling" }, items: ["Git", "GitHub", "Cloudflare", "Resend", "Claude Code", "Gemini"] },
  { group: { pl: "IT i sieci", en: "IT & networks" }, items: ["Windows 11", "Active Directory", "MikroTik", "Cisco", "LAN"] },
];

export const ABOUT = {
  title: { pl: "O mnie", en: "About" },
  p1: {
    pl: "Technik informatyk po egzaminach INF.02 (95%) i INF.03 (94%). Studiuję informatykę ze specjalnością Zarządzanie projektami i UX na Uniwersytecie VIZJA.",
    en: "Certified IT technician, INF.02 (95%) and INF.03 (94%). I study Computer Science with a Project Management and UX specialisation at VIZJA University.",
  },
  p2: {
    pl: "Na co dzień jestem młodszym specjalistą IT w Narodowym Instytucie Fryderyka Chopina, więc widzę technologię od strony ludzi, którzy z niej korzystają. Po godzinach robię strony. Pracuję z Claude Code i Gemini.",
    en: "Day to day I’m a junior IT specialist at the Fryderyk Chopin Institute, so I see technology from the side of the people using it. After hours, I build websites. I work with Claude Code and Gemini.",
  },
  photoAlt: { pl: "Łukasz Kobierecki, portret", en: "Łukasz Kobierecki, portrait" },
  career: { pl: "Doświadczenie", en: "Experience" },
  certs: { pl: "Certyfikaty i kursy", en: "Certificates & courses" },
  stack: { pl: "Stack", en: "Stack" },
  brandLabel: { pl: "Moja marka", en: "My own brand" },
  brandBody: {
    pl: "Pod nazwą CROSSLAB robię strony, systemy, grafiki i nakładki na transmisje dla firm, marek osobistych i klubów sportowych. Tutaj pokazuję proces i decyzje, a na crosslab.pl jest oferta dla klientów.",
    en: "Under the CROSSLAB name I build websites, systems, graphics and stream overlays for businesses, personal brands and sports clubs. Here I show the process and the decisions; crosslab.pl has the offer for clients.",
  },
  brandCta: { pl: "Zobacz crosslab.pl", en: "Visit crosslab.pl" },
};

export const CAREER: { when: string; role: T; where: T }[] = [
  { when: "12.2026 –", role: { pl: "UX/UI i Web Designer, freelance", en: "UX/UI & Web Designer, freelance" }, where: { pl: "Łukasz Kobierecki · CROSSLAB", en: "Łukasz Kobierecki · CROSSLAB" } },
  { when: "08.2026 –", role: { pl: "Młodszy specjalista ds. informatyki", en: "Junior IT specialist" }, where: { pl: "Narodowy Instytut Fryderyka Chopina", en: "Fryderyk Chopin Institute" } },
  { when: "03.2025 – 08.2026", role: { pl: "Asystent trenera", en: "Assistant coach" }, where: { pl: "Warsaw Basketball", en: "Warsaw Basketball" } },
  { when: "10 – 11.2024", role: { pl: "Stażysta, web developer", en: "Web developer intern" }, where: { pl: "Politechnika Warszawska", en: "Warsaw University of Technology" } },
  { when: "03 – 04.2024", role: { pl: "Stażysta, IT helpdesk", en: "IT helpdesk intern" }, where: { pl: "Politechnika Warszawska", en: "Warsaw University of Technology" } },
];

export const CERTS: string[] = [
  "INF.03 · 94% · 2025",
  "INF.02 · 95% · 2024",
  "Cisco CCNA ×3 · 2025–2026",
  "MikroTik MTCNA",
  "Git · Web Designer",
];

export const CONTACT = {
  title: { pl: "Napisz.", en: "Say hi." },
  lead: {
    pl: "Masz rolę UX/UI lub web designera albo projekt, który trzeba zaprojektować i wdrożyć? Odpisuję w ciągu doby.",
    en: "Got a UX/UI or web design role, or a project that needs designing and building? I reply within a day.",
  },
  copy: { pl: "Kopiuj", en: "Copy" },
  copied: { pl: "Skopiowane", en: "Copied" },
  mail: { pl: "Napisz maila", en: "Send an email" },
};

export const UI = {
  skip: { pl: "Przejdź do treści", en: "Skip to content" },
  menu: { pl: "Menu", en: "Menu" },
  contactLabel: { pl: "Kontakt", en: "Contact" },
  navCta: { pl: "Napisz", en: "Contact" },
  close: { pl: "Zamknij", en: "Close" },
  back: { pl: "Wszystkie projekty", en: "All projects" },
  client: { pl: "Klient", en: "Client" },
  role: { pl: "Rola", en: "Role" },
  time: { pl: "Czas", en: "Time" },
  stack: { pl: "Stack", en: "Stack" },
  live: { pl: "Odwiedź stronę", en: "Visit site" },
  figma: { pl: "Zobacz w Figmie", en: "View in Figma" },
  problem: { pl: "Problem", en: "Problem" },
  goal: { pl: "Cel", en: "Goal" },
  process: { pl: "Proces", en: "Process" },
  drag: { pl: "Przeciągnij: lo-fi ↔ hi-fi", en: "Drag: lo-fi ↔ hi-fi" },
  decision: { pl: "Kluczowa decyzja", en: "Key decision" },
  solution: { pl: "Rozwiązanie", en: "Solution" },
  results: { pl: "Wynik", en: "Results" },
  metrics: { pl: "Co bym mierzył", en: "What I’d measure" },
  tech: { pl: "Od strony kodu", en: "Under the hood" },
  next: { pl: "Następny projekt", en: "Next project" },
  footer: { pl: "Zaprojektowane i zakodowane przeze mnie. Next.js, Tailwind, Framer Motion, Lenis.", en: "Designed and built by me. Next.js, Tailwind, Framer Motion, Lenis." },
};
