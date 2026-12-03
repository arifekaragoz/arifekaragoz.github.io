"use strict";

/* =========================================================================
   VŠECHNY TEXTY, OTÁZKY A PŘEKLADY (CS, EN, IT, PT-PT, TR)
   Snadná úprava: každý jazyk má identickou strukturu klíčů.
   ========================================================================= */
const translations = {
  cs: {
    meta: {
      pageTitle: "Bezpečně online — Kvíz o prevenci kyberšikany",
      brand: "Bezpečně online",
      langGroupLabel: "Výběr jazyka"
    },
    ui: {
      helpNav: "Krizová pomoc",
      kicker: "Digitální bezpečnost · Prevence kyberšikany",
      heroTitle: "Jak si poradíš s kyberšikanou v reálných situacích?",
      heroDesc:
        "Vyber si svou roli a projdi si 6 realistických scénářů ze života. Po každé odpovědi hned zjistíš, proč je daný postup bezpečný nebo rizikový.",
      chooseRoleHeading: "Vyberte svou roli",
      shuffleLabel: "Náhodné pořadí odpovědí",
      scenariosCount: "6 scénářů",
      startQuiz: "Spustit kvíz",
      homeHelpNote:
        "Řešíte právě teď kyberšikanu nebo máte strach o sebe či dítě? Pomoc je dostupná ihned a zdarma.",
      openHelplinesBtn: "Zobrazit linky pomoci",
      backToRoles: "Změnit roli",
      questionProgress: "Otázka {current} / {total}",
      correctBadge: "Správná odpověď",
      wrongBadge: "Vaše volba",
      feedbackCorrectTitle: "Správně! Bezpečný postup",
      feedbackWrongTitle: "Pozor, existuje bezpečnější řešení",
      nextQuestion: "Další otázka",
      showResults: "Zobrazit výsledky",
      keyboardHint: "Tip: Můžete použít klávesy 1–4 pro výběr a Enter pro pokračování.",
      scoreLabel: "Celkové skóre",
      tryAgain: "Zkusit znovu",
      changeRole: "Změnit roli",
      recommendationsTitle: "Klíčová doporučení pro vás",
      recommendationsSubtitle: "Praktické zásady, na které se můžete spolehnout v každodenních situacích.",
      helplinesTitle: "Krizové linky pomoci (ČR)",
      helplinesSubtitle: "Bezplatné a důvěrné kontakty pro okamžitou podporu a poradenství.",
      helplineEmergency: "V případě bezprostředního ohrožení života nebo zdraví vždy volejte tísňovou linku 112 nebo Policii ČR 158.",
      reviewTitle: "Přehled vašich odpovědí",
      filterAll: "Všechny ({count})",
      filterCorrect: "Správné ({count})",
      filterWrong: "Chybné ({count})",
      yourAnswerLabel: "Vaše odpověď",
      bestAnswerLabel: "Doporučený postup",
      verdictCorrect: "Správně",
      verdictWrong: "K procvičení",
      emptyFilter: "V této kategorii nemáte žádné otázky.",
      footerText: "Bezpečně online — interaktivní kvíz o prevenci kyberšikany",
      footerMeta: "5 jazyků · 3 cílové skupiny · 18 scénářů",
      closeLabel: "Zavřít"
    },
    helplines: [
      {
        name: "Linka bezpečí",
        desc: "Anonymní a bezplatná pomoc pro děti a studenty do 26 let, nonstop 24/7.",
        phone: "116 111",
        web: "linkabezpeci.cz",
        url: "https://www.linkabezpeci.cz"
      },
      {
        name: "Rodičovská linka",
        desc: "Krizová pomoc a poradenství pro rodiče, prarodiče i učitele při starostech s dětmi.",
        phone: "606 021 021",
        web: "rodicovskalinka.cz",
        url: "https://www.rodicovskalinka.cz"
      },
      {
        name: "E-Bezpečí — online poradna",
        desc: "Specializovaná poradna a metodiky k řešení kyberšikany a online rizik.",
        phone: "",
        web: "e-bezpeci.cz",
        url: "https://www.e-bezpeci.cz"
      }
    ],
    roles: {
      students: {
        title: "Žáci",
        meta: "Pro děti a dospívající · 6 scénářů",
        desc: "Poznej rozdíl mezi škádlením a kyberšikanou, zjisti, jak reagovat jako oběť i svědek a komu si říct o pomoc.",
        topics: ["Reakce oběti i svědka", "Ochrana hesel a soukromí", "Kdy a komu si říct o pomoc"],
        levels: [
          {
            min: 0,
            max: 2,
            title: "Dobrý začátek — stojí za to si to projít znovu",
            summary:
              "V online světě se situace snadno zamotají. Projdi si vysvětlení u jednotlivých scénářů dole — příště už budeš přesně vědět, jak se chránit a nenechat si ubližovat."
          },
          {
            min: 3,
            max: 4,
            title: "Solidní základ, pár situací chce doladit",
            summary:
              "Většinu rizikových situací poznáš správně. Podívej se ještě na odpovědi, kde jsi zaváhal(a), aby tě online manipulace nebo tlak spolužáků nepřekvapily."
          },
          {
            min: 5,
            max: 6,
            title: "Skvělá práce! V online světě se vyznáš",
            summary:
              "Víš, jak chránit sebe i ostatní, kdy ukládat důkazy a že říct si o pomoc je projev odvahy, ne slabosti. Jsi skvělým vzorem i pro své spolužáky."
          }
        ],
        tips: [
          "Neodpovídej na urážky — agresoři často chtějí jen vyvolat tvou silnou reakci.",
          "Dřív než cokoli smažeš nebo zablokuješ, udělej screenshoty jako důkaz.",
          "Nikdy neposílej dál fotky nebo zprávy, které někoho zesměšňují — jako svědek máš velkou moc šikanu zastavit.",
          "Svěř se rodičům, učiteli, školnímu psychologovi nebo zavolej zdarma na Linku bezpečí (116 111)."
        ],
        questions: [
          {
            id: "s1",
            topic: "Škádlení vs. kyberšikana",
            scenario:
              "Spolužáci ve třídní skupině už týden opakovaně posílají upravené fotky, na kterých se ti posmívají. Když jim napíšeš, aby přestali, vysmějí se ti, že „nemáš smysl pro humor“. Co se děje a jak nejlépe zareagovat?",
            options: [
              "Je to jen nevinné škádlení — nejlepší je se tomu taky zasmát a poslat jim zpátky trapnou fotku někoho z nich.",
              "Jde o kyberšikanu, protože ti opakovaně ubližují i přes tvůj nesouhlas. Ulož si screenshoty, nehádej se a řekni to dospělému, kterému věříš.",
              "Hned smaž celou skupinu i historii chatu, aby o tom nikdo nevěděl, a doufej, že je to přestane bavit.",
              "Napiš jim zpátky ještě ostřejší nadávky, aby pochopili, že se nenecháš zastrašit."
            ],
            correctIndex: 1,
            explanation:
              "Legrace končí ve chvíli, kdy se jedna strana cítí ublíženě a řekne „dost“. Opakované posmívání je kyberšikana. Screenshoty pomohou dospělým situaci řešit, zatímco oplácení nebo smazání důkazů situaci jen zhoršuje."
          },
          {
            id: "s2",
            topic: "Role svědka",
            scenario:
              "Kamarád ti v chatu přepošle trapnou fotku spolužačky ze školní šatny, která se rychle šíří po škole, a připíše: „Pošli to dál, ať je sranda.“ Co uděláš?",
            options: [
              "Pošleš to jen dvěma nejlepším kamarádům, protože ti to určitě nikomu neřeknou.",
              "Odpovíš smějícím se smajlíkem, abys nebyl(a) za suchara, ale dál fotku nepošleš.",
              "Fotku nikam neposíláš, smažeš ji, dáš kamarádovi najevo, že to není v pořádku, a řekneš o tom důvěryhodnému dospělému.",
              "Ignoruješ zprávu, ale fotku si necháš uloženou v mobilu pro případ, že by se ti někdy hodila."
            ],
            correctIndex: 2,
            explanation:
              "Šířením ponižující fotky (zvlášť ze šatny) se člověk sám podílí na kyberšikaně a porušuje soukromí. I jeden svědek, který odmítne fotku přeposlat a upozorní dospělého, může oběti zásadně pomoci."
          },
          {
            id: "s3",
            topic: "Anonymní urážky a výhrůžky",
            scenario:
              "Někdo pod anonymním účtem ti začne psát hnusné komentáře pod videa a v soukromých zprávách hrozí, že o tobě po škole rozšíří pomluvy. Jaký postup je nejbezpečnější?",
            options: [
              "Neodepisuj, vyfoť obrazovku se zprávami i profilem, účet zablokuj, nahlas ho platformě a ukaž vše rodičům nebo učiteli.",
              "Založ si falešný profil a zkus vypátrat, kdo za účtem stojí, abys mu to mohl(a) vrátit.",
              "Snaž se mu v dlouhé zprávě vysvětlit, že ti ubližuje, a popros ho, aby přestal.",
              "Zruš si všechny své účty na internetu a nikomu nic neříkej."
            ],
            correctIndex: 0,
            explanation:
              "Na provokace a výhrůžky neodpovídej — důležitý je postup: uložit důkazy (screenshoty včetně názvu účtu), zablokovat a nahlásit profil a zapojit dospělé. Rušit celý svůj účet není nutné a nic nevyřeší."
          },
          {
            id: "s4",
            topic: "Ochrana soukromí a hesla",
            scenario:
              "Tvůj nejlepší kamarád po tobě chce heslo k tvému profilu na sociální síti s tím, že „praví kamarádi před sebou nemají tajemství“. Co uděláš?",
            options: [
              "Heslo mu dáš, aby si nemyslel, že mu nevěříš — v nejhorším si ho někdy změníš.",
              "Dáš mu heslo, jen když ti na oplátku napíše svoje.",
              "Necháš ho přihlášeného na svém telefonu bez hesla, to přece není riziko.",
              "Slušně odmítneš — heslo je jako klíč od soukromého pokoje, nesdílí se ani s nejlepším kamarádem."
            ],
            correctIndex: 3,
            explanation:
              "Sdílení hesla není důkaz přátelství. I pevná kamarádství se mohou pohádat a kdokoli s přístupem k tvému účtu může psát urážky tvým jménem nebo zneužít tvé soukromé zprávy a fotky."
          },
          {
            id: "s5",
            topic: "Tlak na citlivou fotku",
            scenario:
              "Někdo, s kým si píšeš online a tvrdí, že je tvůj vrstevník, po tobě chce intimní fotku a slibuje, že ji hned smaže. Když váháš, začne tě citově vydírat. Co uděláš?",
            options: [
              "Pošleš fotku bez obličeje, protože tě přece nikdo nepozná.",
              "Žádnou fotku nepošleš, komunikaci okamžitě ukončíš, profil zablokuješ a hned se svěříš rodičům nebo důvěryhodnému dospělému.",
              "Pošleš mu fotku jen v aplikaci, kde zprávy po pár sekundách mizí.",
              "Pokračuješ v psaní a snažíš se ho přesvědčit, ať tě má rád i bez fotky."
            ],
            correctIndex: 1,
            explanation:
              "Na internetu nikdy nemáš jistotu, kdo sedí na druhé straně, a i „mizející“ fotku lze vyfotit jiným zařízením. Tlak na intimní fotky je varovný znak manipulace (kybergroomingu). Hned konverzaci ukonči a řekni to dospělému."
          },
          {
            id: "s6",
            topic: "Říct si o pomoc",
            scenario:
              "Už několik dní máš strach jít do školy, protože tě parta spolužáků vyhodila ze skupiny a píše o tobě ošklivé věci. Bojíš se to říct doma, aby ti rodiče nezabavili mobil. Jaká je nejlepší cesta?",
            options: [
              "Vydržet to potichu až do prázdnin, protože bonzovat se nemá.",
              "Vymluvit se na nemoc a chodit za školu, aby ses jim vyhnul(a).",
              "Svěřit se rodičům, školnímu psychologovi, učiteli nebo anonymně zavolat na Linku bezpečí (116 111) — není to tvoje vina.",
              "Zkusit se jim zavděčit a udělat vše, co po tobě chtějí, aby tě vzali zpět."
            ],
            correctIndex: 2,
            explanation:
              "Říct si o pomoc není žalování ani slabost. Kyberšikana sama od sebe málokdy zmizí a je vždy odpovědností toho, kdo ubližuje. Pokud se bojíš mluvit doma, můžeš začít u učitele, psychologa nebo na bezplatné Lince bezpečí."
          }
        ]
      },
      parents: {
        title: "Rodiče",
        meta: "Pro rodiče a zákonné zástupce · 6 scénářů",
        desc: "Rozpoznejte varovné signály, naučte se citlivě mluvit s dítětem, správně zajistit důkazy a účinně spolupracovat se školou.",
        topics: ["Varovné signály a citlivý rozhovor", "Správné zajištění důkazů", "Spolupráce se školou a prevence"],
        levels: [
          {
            min: 0,
            max: 2,
            title: "Užitečné první seznámení s postupem",
            summary:
              "V emočně vypjatých situacích kolem dětí je snadné sáhnout po intuitivní, ale méně účinné reakci. Projděte si doporučení a komentáře u jednotlivých otázek."
          },
          {
            min: 3,
            max: 4,
            title: "Dobrý přehled s prostorem pro zpřesnění",
            summary:
              "Máte zdravý rodičovský instinkt a oporu v zásadách komunikace. Prohlédněte si detaily ohledně evidence důkazů a postupu se školou."
          },
          {
            min: 5,
            max: 6,
            title: "Výborná připravenost — jste pro dítě bezpečnou oporou",
            summary:
              "Víte, jak zachovat klid, chránit důvěru dítěte i jak postupovat systematicky při sběru důkazů a spolupráci se školou."
          }
        ],
        tips: [
          "Neberte dítěti telefon jako první reakci — strach ze ztráty telefonu je hlavní důvod, proč děti kyberšikanu tají.",
          "Vždy nejprve dokumentujte důkazy (celé obrazovky včetně data, času a odkazů) dříve, než obsah nahlásíte a zablokujete.",
          "Neřešte incident přímo s druhým dítětem ani v hněvu na sociálních sítích — postupujte přes školu nebo odborníky.",
          "Udržujte otevřený zájem o online aktivity dítěte průběžně, nejen ve chvíli, kdy nastane problém."
        ],
        questions: [
          {
            id: "p1",
            topic: "Varovné signály",
            scenario:
              "Vaše dvanáctileté dítě dřív chodilo do školy rádo, ale poslední dva týdny si ráno stěžuje na bolesti břicha, špatně spí a při každém pípnutí telefonu znervózní a rychle ho schovává. Jak nejlépe zareagovat?",
            options: [
              "Počkat, až usne, tajně mu projít všechny zprávy v telefonu a pak na něj hned udeřit.",
              "Přikázat mu, ať telefon okamžitě odevzdá na celý měsíc, aby mělo klid.",
              "V klidné chvíli bez výčitek popsat, čeho jste si všimli, vyjádřit obavu a nabídnout bezpečný prostor k rozhovoru.",
              "Neřešit to — v pubertě jsou změny nálad a schovávání telefonu úplně normální."
            ],
            correctIndex: 2,
            explanation:
              "Psychosomatické potíže a úzkost z telefonu bývají častými signály kyberšikany. Klidný rozhovor bez obviňování a hrozby trestu otevírá důvěru, zatímco tajné prohledávání nebo zákaz mobilu dítě obvykle uzavře."
          },
          {
            id: "p2",
            topic: "Citlivý první rozhovor",
            scenario:
              "Dítě se vám konečně svěří, že se mu spolužáci ve skupinovém chatu vysmívají a vyřadili ho ze skupiny. Jaká by měla být vaše úplně první reakce?",
            options: [
              "Poděkovat za důvěru, ujistit dítě, že to není jeho vina, nebrat mu telefon a společně v klidu projít, co se děje.",
              "Hned se zeptat, co těm dětem provedlo, že se k němu takhle chovají.",
              "Okamžitě mu smazat všechny sociální sítě, aby už nemohlo dostávat žádné zprávy.",
              "Říct mu, ať si z toho nic nedělá a napíše jim zpátky něco vtipného."
            ],
            correctIndex: 0,
            explanation:
              "Dítě potřebuje v první chvíli slyšet přijetí a ujištění, že v tom není samo. Zákaz telefonu by vnímalo jako trest za to, že se svěřilo, a příště by pomoc raději nevyhledalo."
          },
          {
            id: "p3",
            topic: "Zajištění důkazů",
            scenario:
              "Dítě vám ukáže urážlivé zprávy a falešný zesměšňující profil na sociální síti. Chce vše ihned smazat, aby se na to nemuselo dívat. Co uděláte jako první krok?",
            options: [
              "Všechno rovnou smažete a účet dítěte zrušíte, aby byl okamžitě klid.",
              "Nejprve pečlivě pořídíte důkazy — screenshoty celé obrazovky včetně data, času, uživatelských jmen a odkazu (URL), a teprve pak obsah nahlásíte a zablokujete.",
              "Napíšete pod příspěvky veřejný komentář, že jste rodič a že věc předáváte právníkovi.",
              "Necháte účet odblokovaný a několik dní čekáte, zda přijdou ještě horší zprávy."
            ],
            correctIndex: 1,
            explanation:
              "Bez uchovaných důkazů se kyberšikana škole, platformě ani policii těžko prokazuje. Celý screenshot se zobrazeným datem, profilem odesílatele a URL adresou je klíčový před nahlášením a blokací."
          },
          {
            id: "p4",
            topic: "Jednání vůči agresorovi",
            scenario:
              "Zjistíte, že urážlivé zprávy posílá konkrétní spolužák ze třídy vašeho dítěte. Jste pochopitelně rozčilení a uvažujete, jak zasáhnout. Jaký postup je správný?",
            options: [
              "Počkat si na spolužáka po vyučování před školou a důrazně si to s ním vyříkat.",
              "Napsat mu z profilu vašeho dítěte ostré varování, aby se polekal.",
              "Zveřejnit screenshoty i se jménem spolužáka v rodičovské skupině na sociální síti.",
              "S druhým dítětem přímo nekonfrontovat; situaci řešit věcně s vedením školy či školním metodikem prevence a v závažných případech s policií."
            ],
            correctIndex: 3,
            explanation:
              "Přímá konfrontace cizího dítěte nebo jeho veřejné pranýřování konflikt vyostřuje a může dostat do právních potíží samotného rodiče. Správnou cestou je systematické řešení přes školu či příslušné orgány."
          },
          {
            id: "p5",
            topic: "Spolupráce se školou",
            scenario:
              "Chystáte se řešit kyberšikanu vašeho dítěte ze strany spolužáků se školou. Jak k jednání přistoupit, aby přineslo skutečnou ochranu dítěte?",
            options: [
              "Domluvit si osobní schůzku s třídním učitelem a školním metodikem prevence, přinést důkazy a dohodnout konkrétní postup i čas kontroly.",
              "Poslat rozčilený hromadný e-mail všem rodičům ve třídě, aby se o problému hned vědělo.",
              "Žádat, aby škola posadila vaše dítě a agresora k jednomu stolu a přiměla je podat si ruce.",
              "Se školou to neřešit, protože zprávy chodily odpoledne mimo vyučování."
            ],
            correctIndex: 0,
            explanation:
              "I když zprávy chodí odpoledne, zasahují do bezpečí ve třídě a škola má povinnost šikanu řešit. Věcná schůzka s důkazy a konkrétním plánem kroků je mnohem účinnější než veřejná konfrontace."
          },
          {
            id: "p6",
            topic: "Dlouhodobá prevence",
            scenario:
              "Vaše dítě dostává první chytrý telefon a chce si založit profil na sociálních sítích. Co funguje jako nejlepší dlouhodobá prevence kyberšikany?",
            options: [
              "Nainstalovat skrytý sledovací software bez vědomí dítěte a pravidelně mu číst soukromé zprávy.",
              "Nechat mu úplnou volnost bez pravidel, aby se naučilo odpovědnosti samo.",
              "Společně nastavit srozumitelná pravidla a soukromí účtů, průběžně se zajímat o jeho online svět a budovat důvěru bez strachu z trestu.",
              "Úplně zakázat používání internetu doma až do osmnácti let."
            ],
            correctIndex: 2,
            explanation:
              "Technická omezení jsou užitečný doplněk pro mladší děti, ale nejúčinnější ochranou je otevřený vztah, jasná společná pravidla a jistota dítěte, že může s každým problémem přijít včas."
          }
        ]
      },
      teachers: {
        title: "Učitelé",
        meta: "Pro pedagogy a vedení škol · 6 scénářů",
        desc: "Metodicky správný postup při odhalení kyberšikany, oddělené rozhovory, komunikace s rodiči i právní a etické povinnosti školy.",
        topics: ["Prevence v třídním kolektivu", "Metodika šetření a komunikace s rodiči", "Právní a etická odpovědnost"],
        levels: [
          {
            min: 0,
            max: 2,
            title: "Doporučujeme osvěžit metodický postup školy",
            summary:
              "Při řešení kyberšikany rozhodují detaily postupu — zejména nekonfrontační šetření, včasná dokumentace a zapojení školního poradenského pracoviště."
          },
          {
            min: 3,
            max: 4,
            title: "Dobrý metodický základ s několika rizikovými body",
            summary:
              "Většinu kroků zvládáte profesionálně. Věnujte pozornost označeným scénářům dole, zejména u hranice oznamovací povinnosti a následné práce s třídou."
          },
          {
            min: 5,
            max: 6,
            title: "Profesionální a bezpečný pedagogický postup",
            summary:
              "Jednáte metodicky, chráníte oběť před sekundární viktimizací, správně zapojujete zákonné zástupce i odborné partnery a myslíte na dlouhodobé klima třídy."
          }
        ],
        tips: [
          "Nikdy nekonfrontujte oběť a agresora společně na jedné schůzce — vždy veďte oddělené rozhovory.",
          "Dokumentujte zjištěné skutečnosti věcně, bez hodnocení a bez prodlení zapojte školního metodika prevence a vedení školy.",
          "S rodiči oběti i agresora jednejte odděleně, na základě ověřených faktů a s jasným plánem ochranných a výchovných opatření.",
          "Při podezření na trestný čin (vydírání, šíření intimních materiálů dětí) neřešte věc jen interně — platí zákonná povinnost součinnosti s policií a OSPOD."
        ],
        questions: [
          {
            id: "t1",
            topic: "Prevence v třídním kolektivu",
            scenario:
              "Na začátku školního roku chcete ve své třídě posílit prevenci kyberšikany a kultivovanou online komunikaci. Který přístup má nejvyšší dlouhodobou účinnost?",
            options: [
              "Jednorázově třídě promítnout zastrašující video o následcích kyberšikany a tím téma pro tento rok uzavřít.",
              "Společně se žáky vytvořit pravidla online komunikace, pravidelně v třídnických hodinách trénovat empatii a roli svědků a jasně představit bezpečné cesty, jak říct o pomoc.",
              "Zakázat žákům používat jakékoliv společné třídní chaty i ve volném čase.",
              "Spoléhat na to, že téma kyberšikany pokryje pouze školní řád vyvěšený na nástěnce."
            ],
            correctIndex: 1,
            explanation:
              "Zastrašující jednorázové akce ani plošné zákazy mimo školu nefungují. Nejlépe působí soustavná práce s klimatem třídy, společná tvorba norem a aktivizace mlčící většiny (svědků)."
          },
          {
            id: "t2",
            topic: "První kroky při odhalení",
            scenario:
              "Žákyně vám o přestávce ukáže skupinový chat třídy, ve kterém ji několik spolužáků opakovaně zesměšňuje upravenými fotografiemi. Jaký je váš bezprostřední správný postup?",
            options: [
              "Hned v následující hodině přečtete zprávy před celou třídou, aby se viníci zastyděli.",
              "Poradíte žákyni, ať si zpráv nevšímá a ze skupiny odejde, čímž se věc vyřeší.",
              "Okamžitě si zavoláte podezřelé žáky na chodbu a bez přípravy na ně udeříte.",
              "Zajistíte žákyni bezpečí a citlivou podporu, důsledně zdokumentujete důkazy (datum, čas, kontext) a bez prodlení zapojíte školního metodika prevence a vedení školy."
            ],
            correctIndex: 3,
            explanation:
              "První prioritou je bezpečí oběti a zachování důkazů. Veřejné otevírání případu ve třídě nebo nepromyšlený střet s agresory vede k eskalaci a zničení důkazů v online prostoru."
          },
          {
            id: "t3",
            topic: "Metodika šetření",
            scenario:
              "Máte podezření na kyberšikanu mezi žáky ve třídě. Kolega navrhuje posadit oběť a podezřelého agresora proti sobě v kabinetu, „ať si to v klidu vyříkají a usmíří se“. Jak zareagujete?",
            options: [
              "Společnou konfrontaci odmítnete — povedete oddělené individuální rozhovory (nejprve s obětí a svědky, až poté s agresory), aby nedošlo k zastrašování a sekundární viktimizaci.",
              "Souhlasíte, protože mediace a podání ruky mezi všemi aktéry je nejrychlejší cesta k řešení šikany.",
              "Pozvete k jednomu stolu oběť, agresora i oba páry rodičů najednou.",
              "Necháte třídu hlasovat, na čí straně je pravda."
            ],
            correctIndex: 0,
            explanation:
              "Kyberšikana není rovnocenný konflikt, nýbrž zneužití mocenské převahy. Přímá konfrontace či mediace oběti a agresora vystavuje oběť zastrašování a dalším útokům. Standardem jsou oddělené rozhovory."
          },
          {
            id: "t4",
            topic: "Komunikace se zákonnými zástupci",
            scenario:
              "Šetření potvrdilo kyberšikanu ve třídě a čeká vás jednání se zákonnými zástupci. Jakým způsobem je metodicky správné rodiče zapojit?",
            options: [
              "Informovat pouze rodiče oběti; rodiče agresora nekontaktovat, aby nedošlo ke konfliktu.",
              "Odeslat oběma rodinám krátký hodnotící e-mail s označením jejich dítěte jako „agresora“ či „oběti“.",
              "Pozvat rodiče oběti a rodiče agresora na oddělené osobní schůzky, vycházet z ověřených faktů bez nálepkování, představit opatření a sepsat zápis s dalšími kroky.",
              "Požádat rodiče oběti, aby si situaci vyřešili sami přímo s rodiči agresora."
            ],
            correctIndex: 2,
            explanation:
              "Oddělené schůzky chrání soukromí i věcnou atmosféru. Práce s ověřenými fakty (nikoli nálepkami), jasný plán ochrany oběti i nápravy chování agresora a písemný zápis budují partnerskou spolupráci."
          },
          {
            id: "t5",
            topic: "Právní a etická rovina",
            scenario:
              "Zjistíte, že se mezi žáky šíří intimní fotografie nezletilé spolužačky spojená s výhrůžkami a vydíráním. Vedení zvažuje vyřešit případ jen interně ve škole, aby neutrpěla pověst školy. Jaký je správný postup?",
            options: [
              "Vyřešit věc potichu jen důtkou ředitele a přeposlat fotografii do sborovny jako důkaz pro všechny učitele.",
              "Okamžitě zajistit bezpečí žákyně, informovat zákonné zástupce a oznámit případ Policii ČR a OSPOD — podezření na trestný čin nelze řešit jen interně a intimní materiál se nesmí přeposílat.",
              "Požádat všechny žáky, aby fotografii smazali, a další orgány nekontaktovat.",
              "Vyčkat dva týdny, zda vydírání samo nepřestane."
            ],
            correctIndex: 1,
            explanation:
              "Šíření intimních materiálů nezletilých a vydírání zakládá podezření ze závažného trestného činu. Škola má povinnost chránit dítě a součinnosti s policií a OSPOD; přeposílání samotné fotografie je navíc nezákonné."
          },
          {
            id: "t6",
            topic: "Obnova třídního klimatu",
            scenario:
              "Akutní případ kyberšikany byl úspěšně zastaven a výchovná opatření byla uložena. Co by mělo následovat, aby se třída dlouhodobě uzdravila?",
            options: [
              "Případ uzavřít a ve třídě se k tématu vztahů už nevracet, aby se na to zapomnělo.",
              "Připomínat viníkovi jeho selhání před třídou pokaždé, když dojde k menšímu konfliktu.",
              "Doporučit oběti, aby raději přestoupila na jinou školu.",
              "Průběžně sledovat bezpečí oběti, spolupracovat se školním poradenským pracovištěm na obnově klimatu třídy a posilovat bezpečné normy bez veřejného pranýřování."
            ],
            correctIndex: 3,
            explanation:
              "Uložení kázeňského opatření samo o sobě nezahojí narušené vztahy. Systematické sledování bezpečí oběti a následná práce s celým kolektivem (ideálně s metodikem prevence či psychologem) brání návratu šikany."
          }
        ]
      }
    }
  },

  en: {
    meta: {
      pageTitle: "Stay Safe Online — Cyberbullying Prevention Quiz",
      brand: "Stay Safe Online",
      langGroupLabel: "Language selection"
    },
    ui: {
      helpNav: "Helplines",
      kicker: "Digital Safety · Cyberbullying Prevention",
      heroTitle: "How would you handle real-life cyberbullying?",
      heroDesc:
        "Choose your role and walk through 6 realistic everyday scenarios. After each choice, you will get clear feedback explaining why a response keeps people safe or adds risk.",
      chooseRoleHeading: "Select your role",
      shuffleLabel: "Randomize answer order",
      scenariosCount: "6 scenarios",
      startQuiz: "Start quiz",
      homeHelpNote:
        "Are you or a child facing cyberbullying right now? Free, confidential support is available immediately.",
      openHelplinesBtn: "View helplines",
      backToRoles: "Change role",
      questionProgress: "Question {current} / {total}",
      correctBadge: "Best response",
      wrongBadge: "Your choice",
      feedbackCorrectTitle: "Correct — safe response",
      feedbackWrongTitle: "There is a safer way to handle this",
      nextQuestion: "Next question",
      showResults: "See results",
      keyboardHint: "Tip: Press 1–4 to choose an answer and Enter to continue.",
      scoreLabel: "Total score",
      tryAgain: "Try again",
      changeRole: "Change role",
      recommendationsTitle: "Key recommendations for you",
      recommendationsSubtitle: "Practical principles you can rely on in everyday digital situations.",
      helplinesTitle: "Crisis & Support Helplines",
      helplinesSubtitle: "Free, confidential services for immediate guidance and support.",
      helplineEmergency: "If someone is in immediate physical danger, always call emergency services (112 in the EU / 999 in the UK / 911 in the US).",
      reviewTitle: "Review your answers",
      filterAll: "All ({count})",
      filterCorrect: "Correct ({count})",
      filterWrong: "To review ({count})",
      yourAnswerLabel: "Your answer",
      bestAnswerLabel: "Recommended response",
      verdictCorrect: "Correct",
      verdictWrong: "Review",
      emptyFilter: "No questions match this filter.",
      footerText: "Stay Safe Online — interactive cyberbullying prevention quiz",
      footerMeta: "5 languages · 3 roles · 18 scenarios",
      closeLabel: "Close"
    },
    helplines: [
      {
        name: "European Child Helpline",
        desc: "Free, confidential support for children and young people across Europe.",
        phone: "116 111",
        web: "childhelplineinternational.org",
        url: "https://childhelplineinternational.org"
      },
      {
        name: "Childline (UK)",
        desc: "Free 24/7 counselling and support for anyone under 19 in the UK.",
        phone: "0800 1111",
        web: "childline.org.uk",
        url: "https://www.childline.org.uk"
      },
      {
        name: "StopBullying Resource Hub",
        desc: "Practical prevention guides for students, parents, and educators.",
        phone: "",
        web: "stopbullying.gov",
        url: "https://www.stopbullying.gov"
      }
    ],
    roles: {
      students: {
        title: "Students",
        meta: "For children & teens · 6 scenarios",
        desc: "Learn to spot cyberbullying, react safely as a target or bystander, protect your privacy, and know when to ask for help.",
        topics: ["Reacting as target & bystander", "Passwords and privacy", "Asking trusted adults for help"],
        levels: [
          {
            min: 0,
            max: 2,
            title: "Good start — worth a quick replay",
            summary:
              "Online situations can get tricky fast. Check the explanations below so next time you know exactly how to protect yourself and stay safe."
          },
          {
            min: 3,
            max: 4,
            title: "Solid instincts, with a few details to sharpen",
            summary:
              "You recognize most online risks already. Reviewing the scenarios you missed will help you stay confident under peer pressure."
          },
          {
            min: 5,
            max: 6,
            title: "Great job! You know how to stay safe online",
            summary:
              "You know how to protect yourself and others, save evidence, and reach out for help without shame. You set a strong example for classmates."
          }
        ],
        tips: [
          "Do not reply to insults — bullies usually want to provoke an angry reaction.",
          "Take screenshots as evidence before blocking, reporting, or deleting anything.",
          "Never forward embarrassing photos or mean messages — bystanders have real power to stop bullying.",
          "Talk to a parent, teacher, school counsellor, or call a free child helpline (116 111)."
        ],
        questions: [
          {
            id: "s1",
            topic: "Teasing vs. cyberbullying",
            scenario:
              "Classmates in your group chat have been posting edited photos mocking you all week. When you ask them to stop, they laugh and say you 'can't take a joke'. What is happening and what should you do?",
            options: [
              "It is harmless teasing — laugh along and post an embarrassing photo of one of them back.",
              "It is cyberbullying because they keep hurting you after you said stop. Save screenshots, avoid arguing, and tell a trusted adult.",
              "Delete the chat history right away so nobody sees it and hope they get bored.",
              "Send harsher insults back so they know not to mess with you."
            ],
            correctIndex: 1,
            explanation:
              "A joke ends the moment someone feels hurt and asks it to stop. Repeated targeting is cyberbullying. Screenshots help adults step in, while retaliating or erasing evidence makes things harder."
          },
          {
            id: "s2",
            topic: "Being an upstander",
            scenario:
              "A friend forwards you an embarrassing locker-room photo of a classmate that is spreading around school and writes: 'Pass it on, it's hilarious.' What do you do?",
            options: [
              "Send it only to your two closest friends because they promised not to share it.",
              "Reply with a laughing emoji so you fit in, but do not forward it.",
              "Do not share it, delete it from your device, tell your friend it is not okay, and inform a trusted adult.",
              "Ignore the message, but keep the photo saved on your phone just in case."
            ],
            correctIndex: 2,
            explanation:
              "Forwarding a humiliating photo (especially from a changing room) makes you part of the harm and violates privacy. One bystander refusing to spread it and alerting an adult can protect the victim."
          },
          {
            id: "s3",
            topic: "Anonymous threats & harassment",
            scenario:
              "An anonymous account starts leaving cruel comments on your videos and threatens in private messages to spread rumours about you at school. What is the safest move?",
            options: [
              "Do not reply; take screenshots of the messages and profile, block and report the account, and show a parent or teacher.",
              "Create a fake account to track down who it is and get revenge.",
              "Write a long message explaining how much it hurts and beg them to stop.",
              "Delete all of your online accounts and keep quiet about it."
            ],
            correctIndex: 0,
            explanation:
              "Avoid engaging with anonymous harassers. Follow the safe sequence: capture evidence (messages and username), block and report the account, and involve a trusted adult."
          },
          {
            id: "s4",
            topic: "Passwords & account privacy",
            scenario:
              "Your best friend asks for your social media password, saying 'real friends have no secrets from each other'. What should you do?",
            options: [
              "Share it so they do not feel hurt — you can always change it later.",
              "Give them your password only if they give you theirs too.",
              "Leave your account logged in on their phone instead of sharing the password.",
              "Politely refuse — a password is like a private house key and should never be shared, even with a best friend."
            ],
            correctIndex: 3,
            explanation:
              "Real friendship never requires handing over private passwords. Even close friendships can have fallouts, and anyone logged into your account can post hurtful things under your name."
          },
          {
            id: "s5",
            topic: "Pressure for intimate photos",
            scenario:
              "Someone you met online who claims to be your age asks for a private photo and promises to delete it right away. When you hesitate, they start pressuring you. What do you do?",
            options: [
              "Send a photo without showing your face so nobody can recognize you.",
              "Refuse to send anything, stop chatting immediately, block the account, and tell a parent or trusted adult right away.",
              "Send it using a disappearing-message app so it vanishes in seconds.",
              "Keep chatting and try to convince them to like you without photos."
            ],
            correctIndex: 1,
            explanation:
              "You can never be sure who is really behind an online profile, and even 'disappearing' images can be captured with another camera. Pressure for intimate images is a serious red flag — stop contact and tell an adult immediately."
          },
          {
            id: "s6",
            topic: "Asking for help",
            scenario:
              "For several days you have dreaded going to school because a group of classmates kicked you out of the chat and posts insults about you. You worry your parents might take away your phone if you tell them. What is best?",
            options: [
              "Endure it silently until the holidays so nobody calls you a snitch.",
              "Pretend to be sick and skip school to avoid them.",
              "Reach out to your parents, a teacher, a school counsellor, or call a free child helpline (116 111) — it is never your fault.",
              "Do whatever the group asks so they might let you back in."
            ],
            correctIndex: 2,
            explanation:
              "Asking for help is brave, not snitching. Cyberbullying rarely stops on its own and is always the bully's responsibility. If talking at home feels tough, a teacher, counsellor, or helpline can support you first."
          }
        ]
      },
      parents: {
        title: "Parents",
        meta: "For parents & guardians · 6 scenarios",
        desc: "Recognize early warning signs, talk calmly with your child, preserve proper evidence, and partner effectively with the school.",
        topics: ["Spotting warning signs", "Preserving evidence properly", "Working with school & prevention"],
        levels: [
          {
            min: 0,
            max: 2,
            title: "A helpful starting point to build your toolkit",
            summary:
              "When your child is hurting, intense emotions can push toward reactive steps that backfire. Review the explanations below for calm, effective strategies."
          },
          {
            min: 3,
            max: 4,
            title: "Strong foundation with a few steps to refine",
            summary:
              "You already handle most conversations thoughtfully. Check the missed scenarios on preserving evidence and collaborating with school staff."
          },
          {
            min: 5,
            max: 6,
            title: "Well prepared — you are a safe anchor for your child",
            summary:
              "You know how to protect trust, document incidents accurately, and guide your child through digital challenges calmly and constructively."
          }
        ],
        tips: [
          "Do not confiscate the phone as a first reaction — fear of losing their device is the top reason children hide cyberbullying.",
          "Capture complete screenshots (date, time, usernames, and URLs) before blocking or reporting abusive content.",
          "Avoid confronting the other child directly or shaming them online; work through the school or authorities.",
          "Stay casually curious about your child's digital life all year round, not only during a crisis."
        ],
        questions: [
          {
            id: "p1",
            topic: "Warning signs",
            scenario:
              "Your 12-year-old used to enjoy school, but for two weeks they have had morning stomachaches, poor sleep, and visibly tense up and hide their phone whenever a notification chimes. What is the best first step?",
            options: [
              "Wait until they sleep, secretly read all their messages, and confront them immediately.",
              "Confiscate the phone for a month so the stress goes away.",
              "At a calm moment without blame, gently share what you noticed, express care, and invite an open conversation.",
              "Ignore it — mood swings and privacy are completely normal at that age."
            ],
            correctIndex: 2,
            explanation:
              "Physical symptoms and phone anxiety are classic signs of online distress. Approaching with calm curiosity rather than accusation or punishment invites honesty instead of secrecy."
          },
          {
            id: "p2",
            topic: "Sensitive first conversation",
            scenario:
              "Your child finally opens up that classmates are mocking them in a group chat and excluding them. What should your very first reaction be?",
            options: [
              "Thank them for trusting you, reassure them it is not their fault, keep their phone as normal, and calmly review what is happening together.",
              "Ask immediately what they did to provoke their classmates.",
              "Delete all of their social media accounts on the spot so no messages can get through.",
              "Tell them to toughen up and reply with a clever comeback."
            ],
            correctIndex: 0,
            explanation:
              "Emotional safety comes first. Reassuring your child and not punishing them by removing their device ensures they continue coming to you when problems arise."
          },
          {
            id: "p3",
            topic: "Preserving evidence",
            scenario:
              "Your child shows you abusive messages and a fake account mocking them, and wants to delete everything immediately so they do not have to see it. What should you do first?",
            options: [
              "Delete everything right away and close your child's account for instant peace of mind.",
              "First preserve clear evidence — full-screen screenshots showing dates, times, usernames, and URLs — then report and block the account.",
              "Post a public warning comment as a parent threatening legal action.",
              "Leave the account unblocked for several days to see if worse messages arrive."
            ],
            correctIndex: 1,
            explanation:
              "Without preserved evidence, schools, platforms, and police have little to act on. Document full context (timestamps, handles, URLs) first, then immediately report and block to stop further harm."
          },
          {
            id: "p4",
            topic: "Dealing with the aggressor",
            scenario:
              "You discover the abusive messages come from a specific classmate. You feel understandably angry and want to act. What is the right approach?",
            options: [
              "Wait for the classmate outside the school gates and give them a stern lecture.",
              "Message the classmate harshly from your child's account to scare them off.",
              "Share the screenshots along with the classmate's name in the parent group chat.",
              "Do not confront the other child directly; address the situation calmly with school leadership or the safeguarding lead, and involve police if serious."
            ],
            correctIndex: 3,
            explanation:
              "Confronting another minor directly or naming them publicly escalates conflict and can create legal issues for you. Structured intervention through the school or authorities protects everyone safely."
          },
          {
            id: "p5",
            topic: "Partnering with the school",
            scenario:
              "You are preparing to raise peer cyberbullying with your child's school. How can you make the collaboration most effective?",
            options: [
              "Request a meeting with the form teacher and safeguarding/prevention lead, bring your organized evidence, and agree on concrete next steps and follow-up.",
              "Send an angry group email to every parent in the class so everyone knows immediately.",
              "Insist the school sits your child and the bully together to shake hands.",
              "Do not involve the school since the messages were sent after school hours."
            ],
            correctIndex: 0,
            explanation:
              "After-school online bullying directly affects classroom safety, and schools have a duty to respond. A constructive meeting backed by documented evidence and clear follow-up yields the best protection."
          },
          {
            id: "p6",
            topic: "Ongoing prevention at home",
            scenario:
              "Your child is getting their first smartphone and wants to join social apps. What works best as long-term prevention against cyberbullying?",
            options: [
              "Install hidden spyware without telling your child and secretly inspect private chats.",
              "Give full freedom with zero rules so they learn independence on their own.",
              "Set clear family agreements and privacy settings together, stay genuinely interested in their online world, and build trust without fear of punishment.",
              "Ban internet use at home completely until age 18."
            ],
            correctIndex: 2,
            explanation:
              "Age-appropriate safety tools help younger kids, but the strongest protection is ongoing dialogue, shared boundaries, and a child who knows they can ask for help early without getting blamed."
          }
        ]
      },
      teachers: {
        title: "Teachers",
        meta: "For educators & school staff · 6 scenarios",
        desc: "Apply sound prevention practices, separate investigative interviews, constructive parent communication, and legal safeguarding duties.",
        topics: ["Classroom climate & prevention", "Safe investigation & parent meetings", "Legal & ethical safeguarding"],
        levels: [
          {
            min: 0,
            max: 2,
            title: "Worth refreshing school safeguarding protocols",
            summary:
              "Handling cyberbullying safely relies on clear procedures — non-confrontational interviews, timely documentation, and early involvement of prevention specialists."
          },
          {
            min: 3,
            max: 4,
            title: "Good professional judgment with key points to review",
            summary:
              "Most of your responses align with best practice. Review the highlighted items below, especially around mandatory reporting and post-incident class recovery."
          },
          {
            min: 5,
            max: 6,
            title: "Strong, methodical safeguarding practice",
            summary:
              "You protect targets from secondary victimization, engage families constructively, uphold legal duties, and rebuild healthy classroom norms."
          }
        ],
        tips: [
          "Never hold joint confrontation or mediation sessions between target and aggressor — always interview separately.",
          "Record factual evidence promptly and involve the school prevention coordinator / safeguarding lead and leadership.",
          "Meet parents of the target and parents of the aggressor separately, focusing on verified facts rather than labels.",
          "When criminal elements appear (extortion, sharing intimate images of minors), involve police and child protection services — never keep it strictly internal."
        ],
        questions: [
          {
            id: "t1",
            topic: "Classroom prevention",
            scenario:
              "At the start of the school year, you want to strengthen cyberbullying prevention and respectful digital habits in your class. Which approach creates the strongest lasting impact?",
            options: [
              "Show one dramatic scare video about cyberbullying and consider the topic covered for the year.",
              "Co-create online communication norms with students, regularly practice empathy and upstander skills in homeroom, and clearly map out safe ways to ask for help.",
              "Forbid students from having any class chat groups outside school hours.",
              "Rely solely on the written school code of conduct posted on the hallway noticeboard."
            ],
            correctIndex: 1,
            explanation:
              "One-off fear tactics and unenforceable off-campus bans rarely change behaviour. Sustained class-climate work, student-owned norms, and empowering bystanders produce durable results."
          },
          {
            id: "t2",
            topic: "Immediate response upon disclosure",
            scenario:
              "During break time, a student shows you a class group chat where several peers repeatedly mock her using altered images. What is your immediate professional response?",
            options: [
              "Read the messages aloud in front of the class next period so the perpetrators feel ashamed.",
              "Advise her to ignore the messages and leave the group so the problem resolves itself.",
              "Pull the suspected students into the hallway immediately and confront them unprepared.",
              "Ensure the student feels safe and supported, document the evidence carefully (date, time, context), and alert the safeguarding/prevention lead and leadership promptly."
            ],
            correctIndex: 3,
            explanation:
              "Immediate priorities are student safety and preserving factual records. Publicly exposing the chat or confronting suspects prematurely risks retaliation and rapid deletion of evidence."
          },
          {
            id: "t3",
            topic: "Investigation methodology",
            scenario:
              "You suspect cyberbullying between students in your class. A colleague suggests sitting the target and suspected bully face-to-face in the staffroom 'to talk it out and shake hands'. How should you respond?",
            options: [
              "Decline joint confrontation — conduct separate individual interviews (starting with the target and witnesses, then suspects) to prevent intimidation and secondary victimization.",
              "Agree, since peer mediation and a handshake is the quickest way to resolve bullying.",
              "Invite the target, the suspect, and both sets of parents around the same table.",
              "Ask the rest of the class to vote on who is telling the truth."
            ],
            correctIndex: 0,
            explanation:
              "Cyberbullying involves a power imbalance, not an equal disagreement. Joint confrontation or mediation exposes the target to intimidation and further harm; separate interviews are mandatory best practice."
          },
          {
            id: "t4",
            topic: "Communicating with parents",
            scenario:
              "An investigation confirms cyberbullying in your class and it is time to engage guardians. What is the methodologically sound approach?",
            options: [
              "Notify only the victim's parents and avoid calling the aggressor's family to prevent conflict.",
              "Send both families a brief email labelling their child as 'the bully' or 'the victim'.",
              "Hold separate in-person meetings with each family, stick to verified facts without labelling, outline protective measures, and document agreed next steps.",
              "Ask the victim's parents to resolve the issue directly with the other family."
            ],
            correctIndex: 2,
            explanation:
              "Separate meetings protect confidentiality and keep discussions constructive. Sticking to factual behaviour rather than character labels, paired with clear action plans and written minutes, supports partnership."
          },
          {
            id: "t5",
            topic: "Legal & ethical duties",
            scenario:
              "You learn that an intimate photo of a minor student is circulating among classmates alongside threats and extortion. Leadership wonders if it can be handled strictly internally to protect the school's reputation. What is right?",
            options: [
              "Handle it quietly with a disciplinary warning and forward the photo to staff as proof.",
              "Immediately protect the student, inform legal guardians, and report the case to police and child protection services — suspected crimes cannot stay internal, and intimate images of minors must never be forwarded.",
              "Ask students to delete the image from their phones and avoid external agencies.",
              "Wait two weeks to see whether the extortion stops on its own."
            ],
            correctIndex: 1,
            explanation:
              "Distributing intimate images of minors and extortion are serious criminal offences. Schools have a legal and ethical duty to involve police and child protection, and forwarding such material is itself illegal."
          },
          {
            id: "t6",
            topic: "Restoring class climate",
            scenario:
              "An acute cyberbullying incident has been halted and disciplinary measures applied. What should follow to restore a healthy class environment?",
            options: [
              "Close the file and avoid discussing peer relationships in class so everyone moves on.",
              "Remind the perpetrator of the incident publicly whenever a minor disagreement happens.",
              "Suggest that the victim transfer to a different school for a fresh start.",
              "Monitor the target's ongoing safety, work with school counsellors/prevention staff to rebuild class climate, and reinforce safe group norms without public shaming."
            ],
            correctIndex: 3,
            explanation:
              "Disciplinary action alone does not repair classroom trust. Ongoing check-ins with the target and structured follow-up work with the whole class prevent recurrence and re-establish safety."
          }
        ]
      }
    }
  },

  it: {
    meta: {
      pageTitle: "Sicuri online — Quiz sulla prevenzione del cyberbullismo",
      brand: "Sicuri online",
      langGroupLabel: "Selezione lingua"
    },
    ui: {
      helpNav: "Linee di aiuto",
      kicker: "Sicurezza digitale · Prevenzione del cyberbullismo",
      heroTitle: "Come affronti il cyberbullismo nelle situazioni reali?",
      heroDesc:
        "Scegli il tuo ruolo e affronta 6 scenari realistici di vita quotidiana. Dopo ogni risposta scoprirai subito perché un comportamento è sicuro oppure rischioso.",
      chooseRoleHeading: "Scegli il tuo ruolo",
      shuffleLabel: "Ordine casuale delle risposte",
      scenariosCount: "6 scenari",
      startQuiz: "Inizia il quiz",
      homeHelpNote:
        "Tu o un minore state vivendo un episodio di cyberbullismo proprio ora? L'aiuto è gratuito, riservato e subito disponibile.",
      openHelplinesBtn: "Mostra linee di aiuto",
      backToRoles: "Cambia ruolo",
      questionProgress: "Domanda {current} / {total}",
      correctBadge: "Risposta migliore",
      wrongBadge: "Tua scelta",
      feedbackCorrectTitle: "Esatto! Comportamento sicuro",
      feedbackWrongTitle: "Attenzione, c'è una scelta più sicura",
      nextQuestion: "Prossima domanda",
      showResults: "Vedi risultati",
      keyboardHint: "Suggerimento: premi i tasti 1–4 per rispondere e Invio per continuare.",
      scoreLabel: "Punteggio totale",
      tryAgain: "Riprova",
      changeRole: "Cambia ruolo",
      recommendationsTitle: "Consigli chiave per te",
      recommendationsSubtitle: "Regole pratiche su cui fare affidamento nelle situazioni di ogni giorno.",
      helplinesTitle: "Linee di aiuto e supporto (Italia)",
      helplinesSubtitle: "Contatti gratuiti e riservati per ascolto immediato e segnalazioni.",
      helplineEmergency: "In caso di pericolo immediato per la sicurezza personale, chiama sempre il Numero Unico di Emergenza 112.",
      reviewTitle: "Riepilogo delle tue risposte",
      filterAll: "Tutte ({count})",
      filterCorrect: "Corrette ({count})",
      filterWrong: "Da rivedere ({count})",
      yourAnswerLabel: "La tua risposta",
      bestAnswerLabel: "Comportamento consigliato",
      verdictCorrect: "Corretta",
      verdictWrong: "Da rivedere",
      emptyFilter: "Nessuna domanda in questa categoria.",
      footerText: "Sicuri online — quiz interattivo sulla prevenzione del cyberbullismo",
      footerMeta: "5 lingue · 3 ruoli · 18 scenari",
      closeLabel: "Chiudi"
    },
    helplines: [
      {
        name: "Telefono Azzurro — Linea Ascolto",
        desc: "Supporto gratuito e riservato per bambini, adolescenti e famiglie, attivo 24 ore su 24.",
        phone: "19696",
        web: "azzurro.it",
        url: "https://azzurro.it"
      },
      {
        name: "Linea Europea per l'Infanzia",
        desc: "Numero armonizzato europeo per il supporto ai minori in difficoltà.",
        phone: "116 111",
        web: "azzurro.it",
        url: "https://azzurro.it"
      },
      {
        name: "Polizia Postale — Commissariato di PS Online",
        desc: "Portale ufficiale per segnalazioni, consigli e tutela dai reati informatici.",
        phone: "",
        web: "commissariatodips.it",
        url: "https://www.commissariatodips.it"
      }
    ],
    roles: {
      students: {
        title: "Studenti",
        meta: "Per ragazzi e ragazze · 6 scenari",
        desc: "Impara a riconoscere il cyberbullismo, reagire da vittima o testimone, proteggere la privacy e chiedere aiuto senza vergogna.",
        topics: ["Reagire da vittima o testimone", "Password e privacy", "Quando e a chi chiedere aiuto"],
        levels: [
          {
            min: 0,
            max: 2,
            title: "Buon inizio — vale la pena riprovare",
            summary:
              "Online è facile cadere in trappole o reagire d'istinto. Leggi le spiegazioni qui sotto: la prossima volta saprai subito come difenderti al meglio."
          },
          {
            min: 3,
            max: 4,
            title: "Buona base, con qualche dettaglio da migliorare",
            summary:
              "Riconosci già molti rischi digitali. Dai un'occhiata alle risposte da rivedere per affrontare con sicurezza anche le pressioni del gruppo."
          },
          {
            min: 5,
            max: 6,
            title: "Ottimo lavoro! Sai muoverti online in sicurezza",
            summary:
              "Sai come proteggere te stesso e gli altri, salvare le prove e chiedere aiuto quando serve. Sei un ottimo esempio per i tuoi compagni."
          }
        ],
        tips: [
          "Non rispondere agli insulti: chi fa cyberbullismo cerca quasi sempre una tua reazione arrabbiata.",
          "Prima di bloccare o cancellare qualsiasi cosa, fai degli screenshot come prova.",
          "Non inoltrare mai foto o messaggi che umiliano qualcuno: anche un solo testimone può fermare la catena.",
          "Parlane con i genitori, un insegnante, lo psicologo scolastico o chiama Telefono Azzurro (1.96.96)."
        ],
        questions: [
          {
            id: "s1",
            topic: "Scherzo vs. cyberbullismo",
            scenario:
              "Nella chat di classe alcuni compagni inviano da una settimana foto modificate per prenderti in giro. Quando chiedi di smettere, ridono dicendo che «non sai stare allo scherzo». Che cosa sta succedendo e come reagire?",
            options: [
              "È solo uno scherzo innocuo: ridici sopra e manda una foto imbarazzante di uno di loro.",
              "È cyberbullismo perché continuano a ferirti nonostante il tuo no. Salva gli screenshot, non litigare e parlane con un adulto di fiducia.",
              "Cancella subito tutta la chat così nessuno lo scopre e spera che si stanchino.",
              "Rispondi con insulti ancora più pesanti per far vedere che non hai paura."
            ],
            correctIndex: 1,
            explanation:
              "Lo scherzo finisce nel momento in cui chi lo subisce sta male e chiede di smettere. Continuare apposta è cyberbullismo: salvare le prove e coinvolgere un adulto è il modo giusto per fermarlo."
          },
          {
            id: "s2",
            topic: "Il ruolo del testimone",
            scenario:
              "Un amico ti inoltra una foto imbarazzante di una compagna scattata negli spogliatoi, che sta girando per la scuola, e scrive: «Mandala in giro, fa ridere». Che cosa fai?",
            options: [
              "La mandi solo ai tuoi due migliori amici perché ti fidi di loro.",
              "Rispondi con una faccina che ride per non sembrare noioso, ma non la inoltri.",
              "Non la condividi, la cancelli dal telefono, dici all'amico che non è giusto e avvisi un adulto di fiducia.",
              "Ignori il messaggio ma tieni la foto salvata nella galleria, non si sa mai."
            ],
            correctIndex: 2,
            explanation:
              "Inoltrare una foto umiliante (ancor più se scattata in uno spogliatoio) rende complici del danno e viola la legge. Rifiutare la diffusione e avvisare un adulto può proteggere concretamente la vittima."
          },
          {
            id: "s3",
            topic: "Insulti e minacce anonime",
            scenario:
              "Un profilo anonimo inizia a scrivere commenti offensivi sotto i tuoi video e ti minaccia in privato di diffondere pettegolezzi su di te a scuola. Qual è la scelta più sicura?",
            options: [
              "Non rispondere, fai screenshot dei messaggi e del profilo, blocca e segnala l'account e mostra tutto ai genitori o a un docente.",
              "Crea un profilo falso per scoprire chi c'è dietro e vendicarti.",
              "Scrivi un lungo messaggio spiegando quanto ci stai male e pregandolo di smettere.",
              "Chiudi tutti i tuoi profili online e non dirlo a nessuno."
            ],
            correctIndex: 0,
            explanation:
              "Non alimentare chi ti provoca in modo anonimo. La sequenza sicura è: raccogliere prove (screenshot con nome profilo), bloccare e segnalare l'account e coinvolgere subito un adulto."
          },
          {
            id: "s4",
            topic: "Privacy e password",
            scenario:
              "Il tuo migliore amico ti chiede la password del tuo profilo social dicendo che «i veri amici non hanno segreti». Che cosa fai?",
            options: [
              "Gliela dai per non offenderlo, tanto la puoi cambiare più avanti.",
              "Gliela dai solo se anche lui ti dà la sua.",
              "Lasci il tuo account collegato sul suo telefono senza dargli la password.",
              "Rifiuti con gentilezza: la password è come la chiave di casa e non si condivide neppure con il migliore amico."
            ],
            correctIndex: 3,
            explanation:
              "La fiducia tra amici non si misura condividendo le password. I rapporti possono cambiare e chi accede al tuo profilo può inviare messaggi offensivi a tuo nome o leggere conversazioni private."
          },
          {
            id: "s5",
            topic: "Pressioni per foto intime",
            scenario:
              "Una persona conosciuta online che dice di avere la tua età ti chiede una foto intima promettendo di cancellarla subito. Quando esiti, inizia a farti pressione. Che cosa fai?",
            options: [
              "Mandi una foto senza inquadrare il viso così nessuno può riconoscerti.",
              "Non mandi alcuna foto, interrompi subito la chat, blocchi il profilo e ne parli immediatamente con i genitori o un adulto di fiducia.",
              "La mandi con una funzione che fa sparire la foto dopo pochi secondi.",
              "Continui a scrivergli cercando di convincerlo a volerti bene anche senza foto."
            ],
            correctIndex: 1,
            explanation:
              "Online non puoi sapere con certezza chi c'è dall'altra parte e anche le foto «a scomparsa» possono essere fotografate con un altro dispositivo. Ogni pressione per immagini intime è un campanello d'allarme serio: interrompi tutto e chiedi aiuto."
          },
          {
            id: "s6",
            topic: "Chiedere aiuto",
            scenario:
              "Da alcuni giorni hai paura di andare a scuola perché un gruppo di compagni ti ha escluso dalla chat e scrive offese su di te. Temi di dirlo a casa perché hai paura che ti tolgano il telefono. Qual è la scelta migliore?",
            options: [
              "Sopportare in silenzio fino alle vacanze per non fare la spia.",
              "Fingere di stare male per saltare la scuola ed evitarli.",
              "Confidarti con i genitori, un insegnante, lo psicologo scolastico o chiamare gratuitamente Telefono Azzurro (1.96.96): non è colpa tua.",
              "Fare tutto ciò che vuole il gruppo sperando di essere riammesso."
            ],
            correctIndex: 2,
            explanation:
              "Chiedere aiuto non significa fare la spia, ma proteggersi. Il cyberbullismo raramente finisce da solo e la responsabilità è sempre di chi aggredisce. Se temi di parlarne subito a casa, inizia da un docente o da una linea di ascolto."
          }
        ]
      },
      parents: {
        title: "Genitori",
        meta: "Per genitori e tutori · 6 scenari",
        desc: "Riconoscete i segnali di disagio, dialogate con empatia, raccogliete le prove nel modo corretto e collaborate con la scuola.",
        topics: ["Segnali di allarme e dialogo", "Raccolta corretta delle prove", "Collaborazione con la scuola"],
        levels: [
          {
            min: 0,
            max: 2,
            title: "Un primo passo utile per orientarsi",
            summary:
              "Quando un figlio soffre è naturale reagire d'impulso, ma alcune scelte possono chiudere il dialogo. Consultate i chiarimenti qui sotto per intervenire con efficacia."
          },
          {
            min: 3,
            max: 4,
            title: "Buona consapevolezza con qualche punto da affinare",
            summary:
              "Avete già ottime basi di ascolto. Rivedete gli scenari sbagliati, in particolare su conservazione delle prove e gestione con la scuola."
          },
          {
            min: 5,
            max: 6,
            title: "Ottima preparazione — siete un punto di riferimento sicuro",
            summary:
              "Sapete custodire la fiducia di vostro figlio, documentare i fatti correttamente e collaborare con la scuola in modo calmo ed efficace."
          }
        ],
        tips: [
          "Non togliete il telefono come prima reazione: la paura di perderlo è il motivo principale per cui i ragazzi nascondono il cyberbullismo.",
          "Salvate sempre screenshot completi (data, ora, nomi utente e URL) prima di segnalare o bloccare i profili.",
          "Evitate scontri diretti con l'altro minore o sfoghi pubblici sui social: agite tramite scuola e autorità competenti.",
          "Coltivate una curiosità regolare e non giudicante per la vita digitale di vostro figlio tutto l'anno."
        ],
        questions: [
          {
            id: "p1",
            topic: "Segnali di allarme",
            scenario:
              "Vostro figlio di 12 anni andava volentieri a scuola, ma da due settimane lamenta mal di pancia al mattino, dorme male e a ogni notifica del telefono si agita e nasconde lo schermo. Come reagire al meglio?",
            options: [
              "Aspettare che dorma, leggere di nascosto tutte le chat e affrontarlo subito.",
              "Sequestrargli il telefono per un mese intero così si calma.",
              "In un momento tranquillo e senza rimproveri, condividere ciò che avete notato, mostrare vicinanza e offrire uno spazio sicuro di ascolto.",
              "Non farci caso: sbalzi d'umore e segretezza sono normali a quell'età."
            ],
            correctIndex: 2,
            explanation:
              "Disturbi psicosomatici e ansia legata alle notifiche sono segnali frequenti di cyberbullismo. Un dialogo calmo e accogliente apre la fiducia, mentre controlli segreti o punizioni portano alla chiusura."
          },
          {
            id: "p2",
            topic: "Il primo dialogo",
            scenario:
              "Vostro figlio trova finalmente il coraggio di dirvi che i compagni lo insultano in una chat di gruppo e lo escludono. Quale dovrebbe essere la vostra prima reazione?",
            options: [
              "Ringraziarlo per la fiducia, rassicurarlo che non è colpa sua, non togliergli il telefono come punizione e guardare insieme con calma cosa sta accadendo.",
              "Chiedergli subito cos'ha fatto per provocare i compagni.",
              "Cancellare immediatamente tutti i suoi profili social per evitare altri messaggi.",
              "Dirgli di non farne un dramma e di rispondere a tono."
            ],
            correctIndex: 0,
            explanation:
              "Nel momento della confidenza il ragazzo ha bisogno di sentirsi accolto e protetto. Ritirare il telefono verrebbe vissuto come una punizione per aver parlato."
          },
          {
            id: "p3",
            topic: "Conservazione delle prove",
            scenario:
              "Vostro figlio vi mostra messaggi offensivi e un profilo falso creato per deriderlo, ma vorrebbe cancellare tutto subito per non vederlo più. Qual è il primo passo giusto?",
            options: [
              "Cancellare subito tutto ed eliminare l'account di vostro figlio per chiudere la faccenda.",
              "Raccogliere prima le prove con cura — screenshot a schermo intero con data, ora, nomi utente e link (URL) — e solo dopo segnalare e bloccare il profilo.",
              "Scrivere un commento pubblico sotto i post minacciando azioni legali.",
              "Lasciare il profilo sbloccato per qualche giorno in attesa di messaggi più gravi."
            ],
            correctIndex: 1,
            explanation:
              "Senza prove complete diventa molto difficile per la scuola, la piattaforma o la Polizia Postale intervenire. Documentare prima e bloccare/segnalare subito dopo tutela il minore su entrambi i fronti."
          },
          {
            id: "p4",
            topic: "Come rapportarsi all'aggressore",
            scenario:
              "Scoprite che gli insulti provengono da un compagno di classe preciso. Siete comprensibilmente arrabbiati. Qual è la strada corretta?",
            options: [
              "Aspettare il compagno fuori da scuola e rimproverarlo duramente.",
              "Scrivergli un messaggio intimidatorio dal profilo di vostro figlio.",
              "Pubblicare gli screenshot con il nome del compagno nella chat dei genitori.",
              "Non affrontare direttamente l'altro minore; gestire la situazione con calma tramite la dirigenza scolastica o il referente antibullismo e, nei casi gravi, con la Polizia Postale."
            ],
            correctIndex: 3,
            explanation:
              "Affrontare direttamente un altro minore o esporlo pubblicamente inasprisce il conflitto e può comportare responsabilità legali. Il canale corretto è la scuola o le autorità competenti."
          },
          {
            id: "p5",
            topic: "Collaborazione con la scuola",
            scenario:
              "State per segnalare alla scuola il cyberbullismo subito da vostro figlio da parte di compagni. Come rendere l'intervento davvero efficace?",
            options: [
              "Chiedere un colloquio con il coordinatore di classe e il referente per il cyberbullismo, portare le prove raccolte e concordare un piano di tutela e verifica.",
              "Inviare un'email polemica a tutti i genitori della classe per rendere noto il caso.",
              "Chiedere che la scuola metta vostro figlio e il bullo allo stesso tavolo per farli stringere la mano.",
              "Non coinvolgere la scuola poiché i messaggi sono arrivati nel pomeriggio."
            ],
            correctIndex: 0,
            explanation:
              "Anche se gli episodi avvengono fuori orario scolastico, incidono sul benessere in classe e la scuola ha il dovere di attivarsi (Legge 71/2017). Un colloquio costruttivo con prove documentate è lo strumento più efficace."
          },
          {
            id: "p6",
            topic: "Prevenzione in famiglia",
            scenario:
              "Vostro figlio riceve il suo primo smartphone e vuole usare i social. Quale approccio funziona meglio come prevenzione a lungo termine?",
            options: [
              "Installare un'app spia nascosta e leggere di nascosto tutte le sue chat private.",
              "Lasciargli libertà totale senza regole perché impari da solo.",
              "Stabilire insieme regole chiare e impostazioni di privacy, interessarsi regolarmente alla sua vita online e costruire fiducia senza paura di punizioni.",
              "Vietare completamente l'uso di internet a casa fino ai 18 anni."
            ],
            correctIndex: 2,
            explanation:
              "Gli strumenti di controllo parentale aiutano i più piccoli, ma la protezione più solida resta una relazione aperta con regole condivise, in cui il figlio sappia di poter chiedere aiuto in tempo."
          }
        ]
      },
      teachers: {
        title: "Docenti",
        meta: "Per insegnanti e dirigenti · 6 scenari",
        desc: "Metodologie di prevenzione in classe, colloqui separati, comunicazione con le famiglie e responsabilità legali ed etiche della scuola.",
        topics: ["Prevenzione nel gruppo classe", "Gestione e colloqui con le famiglie", "Aspetti legali ed etici"],
        levels: [
          {
            min: 0,
            max: 2,
            title: "Utile ripassare le procedure scolastiche di tutela",
            summary:
              "Nella gestione del cyberbullismo contano i dettagli operativi: colloqui separati, documentazione tempestiva e attivazione del referente antibullismo."
          },
          {
            min: 3,
            max: 4,
            title: "Buona impostazione metodologica con alcuni punti da consolidare",
            summary:
              "La maggior parte delle scelte è corretta. Rivedete le situazioni segnalate, soprattutto su obblighi di segnalazione e ripristino del clima di classe."
          },
          {
            min: 5,
            max: 6,
            title: "Approccio professionale, metodico e sicuro",
            summary:
              "Tutelate la vittima dalla vittimizzazione secondaria, coinvolgete correttamente le famiglie e le autorità e lavorate sul benessere duraturo della classe."
          }
        ],
        tips: [
          "Non organizzate mai confronti diretti o mediazioni congiunte tra vittima e aggressore: i colloqui devono essere separati.",
          "Documentate i fatti in modo oggettivo e coinvolgete subito il referente per il cyberbullismo e la dirigenza.",
          "Incontrate separatamente le famiglie di vittima e aggressore, basandovi su fatti verificati ed evitando etichette.",
          "In presenza di possibili reati (estorsione, diffusione di immagini intime di minori), attivate sempre Polizia Postale e servizi di tutela: non gestite il caso solo internamente."
        ],
        questions: [
          {
            id: "t1",
            topic: "Prevenzione in classe",
            scenario:
              "All'inizio dell'anno scolastico desiderate rafforzare la prevenzione del cyberbullismo e una comunicazione digitale rispettosa in classe. Quale approccio è più efficace nel tempo?",
            options: [
              "Mostrare una sola volta un video scioccante sul cyberbullismo e considerare chiuso l'argomento.",
              "Costruire insieme agli studenti regole condivise di comunicazione online, allenare empatia e ruolo attivo dei testimoni durante l'anno e indicare canali sicuri per chiedere aiuto.",
              "Vietare agli studenti di avere chat di classe nel tempo libero.",
              "Affidarsi esclusivamente al regolamento d'istituto pubblicato sul sito della scuola."
            ],
            correctIndex: 1,
            explanation:
              "Interventi episodici basati sulla paura o divieti non controllabili fuori scuola hanno scarso effetto. La continuità educativa, le regole partecipate e il coinvolgimento dei testimoni producono cambiamenti duraturi."
          },
          {
            id: "t2",
            topic: "Primi passi dopo la segnalazione",
            scenario:
              "Durante la ricreazione una studentessa vi mostra la chat di classe in cui alcuni compagni la deridono ripetutamente con foto ritoccate. Qual è il primo intervento corretto?",
            options: [
              "Leggere i messaggi ad alta voce davanti a tutta la classe l'ora successiva per far vergognare i responsabili.",
              "Consigliarle di ignorare i messaggi e uscire dal gruppo così il problema passa.",
              "Chiamare subito in corridoio i sospetti responsabili e rimproverarli senza preparazione.",
              "Garantire accoglienza e sicurezza alla studentessa, documentare con cura le prove (data, ora, contesto) e informare tempestivamente referente antibullismo e dirigenza."
            ],
            correctIndex: 3,
            explanation:
              "Le priorità immediate sono la protezione della vittima e la conservazione dei fatti. Esporre il caso in classe o affrontare subito gli autori rischia di generare ritorsioni e la cancellazione delle prove."
          },
          {
            id: "t3",
            topic: "Metodologia dei colloqui",
            scenario:
              "Avete un sospetto di cyberbullismo tra studenti della classe. Un collega propone di far sedere vittima e presunto autore uno di fronte all'altro in sala docenti «per chiarirsi e stringersi la mano». Come rispondete?",
            options: [
              "Rifiutate il confronto diretto: conducete colloqui individuali separati (prima con la vittima e i testimoni, poi con gli autori) per evitare intimidazioni e vittimizzazione secondaria.",
              "Accettate, perché la mediazione diretta tra pari è il modo più rapido per chiudere episodi di bullismo.",
              "Convocate allo stesso tavolo vittima, aggressore ed entrambe le famiglie contemporaneamente.",
              "Chiedete alla classe di votare chi sta dicendo la verità."
            ],
            correctIndex: 0,
            explanation:
              "Il cyberbullismo non è un conflitto alla pari ma un abuso di potere. Mettere vittima e aggressore nello stesso colloquio espone la vittima a intimidazioni; i colloqui separati sono uno standard metodologico essenziale."
          },
          {
            id: "t4",
            topic: "Comunicazione con le famiglie",
            scenario:
              "Gli accertamenti confermano un episodio di cyberbullismo in classe ed è il momento di convocare le famiglie. Come procedere correttamente?",
            options: [
              "Avvisare solo i genitori della vittima evitando di contattare quelli dell'aggressore per non creare tensioni.",
              "Inviare a entrambe le famiglie una breve email etichettando il figlio come «bullo» o «vittima».",
              "Convocare separatamente i genitori della vittima e quelli dell'aggressore, esporre fatti verificati senza etichettare, illustrare le misure adottate e verbalizzare i passi successivi.",
              "Invitare i genitori della vittima a risolvere la questione direttamente con l'altra famiglia."
            ],
            correctIndex: 2,
            explanation:
              "Incontri separati tutelano riservatezza e lucidità. Partire dai fatti documentati, evitando giudizi sulla persona e definendo impegni scritti, favorisce la corresponsabilità educativa."
          },
          {
            id: "t5",
            topic: "Responsabilità legale ed etica",
            scenario:
              "Scoprite che tra gli studenti circola una foto intima di una compagna minorenne accompagnata da minacce ed estorsione. Qualcuno propone di gestire tutto internamente per tutelare l'immagine della scuola. Qual è il comportamento corretto?",
            options: [
              "Risolvere tutto in silenzio con una nota disciplinare e inoltrare la foto ai colleghi come prova.",
              "Tutelare subito la studentessa, informare i genitori e segnalare il caso alla Polizia Postale e ai servizi di tutela dei minori: i sospetti reati non si gestiscono solo internamente e il materiale intimo non va mai inoltrato.",
              "Chiedere agli studenti di cancellare la foto dai telefoni senza coinvolgere autorità esterne.",
              "Attendere due settimane per verificare se le minacce cessano da sole."
            ],
            correctIndex: 1,
            explanation:
              "La diffusione di immagini intime di minori e l'estorsione configurano reati gravi. La scuola ha l'obbligo di tutelare la minore e attivare le autorità competenti; inoltre inoltrare l'immagine costituisce a sua volta reato."
          },
          {
            id: "t6",
            topic: "Ripristino del clima di classe",
            scenario:
              "L'episodio acuto di cyberbullismo è stato fermato e sono stati applicati i provvedimenti educativi. Che cosa dovrebbe seguire per un recupero duraturo della classe?",
            options: [
              "Archiviare il caso e non parlare più di relazioni in classe per non riaprire la ferita.",
              "Ricordare pubblicamente al responsabile il suo errore ogni volta che nasce un piccolo attrito.",
              "Suggerire alla vittima di cambiare scuola per ricominciare altrove.",
              "Monitorare nel tempo la sicurezza della vittima, collaborare con lo sportello psicologico o il team antibullismo per ricostruire il clima di classe e rafforzare norme positive senza gogna pubblica."
            ],
            correctIndex: 3,
            explanation:
              "La sola sanzione non risana le dinamiche di gruppo. Monitoraggio continuo della vittima e interventi educativi mirati con tutta la classe prevengono ricadute e ricostruiscono fiducia."
          }
        ]
      }
    }
  },

  "pt-PT": {
    meta: {
      pageTitle: "Seguros Online — Questionário de Prevenção do Ciberbullying",
      brand: "Seguros Online",
      langGroupLabel: "Seleção de idioma"
    },
    ui: {
      helpNav: "Linhas de apoio",
      kicker: "Segurança digital · Prevenção do ciberbullying",
      heroTitle: "Como reages ao ciberbullying em situações reais?",
      heroDesc:
        "Escolhe o teu perfil e percorre 6 cenários realistas do dia a dia. Após cada resposta, ficas logo a saber porque é que uma atitude é segura ou arriscada.",
      chooseRoleHeading: "Selecione o seu perfil",
      shuffleLabel: "Ordem aleatória das respostas",
      scenariosCount: "6 cenários",
      startQuiz: "Iniciar questionário",
      homeHelpNote:
        "Está a enfrentar uma situação de ciberbullying neste momento? O apoio é gratuito, confidencial e está disponível de imediato.",
      openHelplinesBtn: "Ver linhas de apoio",
      backToRoles: "Mudar de perfil",
      questionProgress: "Pergunta {current} / {total}",
      correctBadge: "Melhor resposta",
      wrongBadge: "A sua escolha",
      feedbackCorrectTitle: "Correto! Procedimento seguro",
      feedbackWrongTitle: "Atenção, existe uma opção mais segura",
      nextQuestion: "Pergunta seguinte",
      showResults: "Ver resultados",
      keyboardHint: "Dica: utilize as teclas 1–4 para escolher e Enter para avançar.",
      scoreLabel: "Pontuação total",
      tryAgain: "Tentar novamente",
      changeRole: "Mudar de perfil",
      recommendationsTitle: "Recomendações essenciais para si",
      recommendationsSubtitle: "Princípios práticos em que pode confiar no quotidiano digital.",
      helplinesTitle: "Linhas de apoio em Portugal",
      helplinesSubtitle: "Contactos gratuitos e confidenciais para aconselhamento e ajuda imediata.",
      helplineEmergency: "Em caso de perigo imediato para a integridade física ou segurança, ligue sempre o 112.",
      reviewTitle: "Resumo das suas respostas",
      filterAll: "Todas ({count})",
      filterCorrect: "Corretas ({count})",
      filterWrong: "A rever ({count})",
      yourAnswerLabel: "A sua resposta",
      bestAnswerLabel: "Procedimento recomendado",
      verdictCorrect: "Correta",
      verdictWrong: "A rever",
      emptyFilter: "Não existem perguntas nesta categoria.",
      footerText: "Seguros Online — questionário interativo de prevenção do ciberbullying",
      footerMeta: "5 idiomas · 3 perfis · 18 cenários",
      closeLabel: "Fechar"
    },
    helplines: [
      {
        name: "SOS Criança (IAC)",
        desc: "Linha gratuita e confidencial de apoio a crianças e jovens em Portugal.",
        phone: "116 111",
        web: "iacrianca.pt",
        url: "https://iacrianca.pt"
      },
      {
        name: "Linha Internet Segura (APAV / Centro Internet Segura)",
        desc: "Apoio gratuito a vítimas de ciberbullying, dúvidas sobre segurança online e denúncia de conteúdos ilegais.",
        phone: "800 21 90 90",
        web: "internetsegura.pt",
        url: "https://www.internetsegura.pt"
      }
    ],
    roles: {
      students: {
        title: "Alunos",
        meta: "Para crianças e jovens · 6 cenários",
        desc: "Aprende a distinguir brincadeira de ciberbullying, a reagir como vítima ou testemunha, a proteger a privacidade e a pedir ajuda.",
        topics: ["Reagir como vítima e testemunha", "Palavras-passe e privacidade", "Quando e a quem pedir ajuda"],
        levels: [
          {
            min: 0,
            max: 2,
            title: "Bom começo — vale a pena repetir",
            summary:
              "No mundo digital é fácil agir por impulso. Lê com atenção as explicações abaixo: da próxima vez vais saber exatamente como te protegeres."
          },
          {
            min: 3,
            max: 4,
            title: "Boa base, com alguns pontos a melhorar",
            summary:
              "Já consegues identificar a maioria dos riscos online. Revê as situações em que hesitaste para ficares ainda mais preparado(a)."
          },
          {
            min: 5,
            max: 6,
            title: "Excelente trabalho! Sabes proteger-te online",
            summary:
              "Sabes proteger-te a ti e aos outros, guardar provas e pedir ajuda sem vergonha. És um ótimo exemplo para os teus colegas."
          }
        ],
        tips: [
          "Não respondas a provocações — quem pratica ciberbullying quer sobretudo provocar uma reação de raiva.",
          "Antes de bloqueares ou apagares o que quer que seja, faz capturas de ecrã como prova.",
          "Nunca reenvies fotografias ou mensagens que humilhem alguém — como testemunha, tens o poder de travar o abuso.",
          "Fala com os teus pais, um professor, o psicólogo da escola ou liga gratuitamente para a SOS Criança (116 111) ou Linha Internet Segura (800 21 90 90)."
        ],
        questions: [
          {
            id: "s1",
            topic: "Brincadeira vs. ciberbullying",
            scenario:
              "Há uma semana que colegas no grupo da turma estão a enviar fotografias alteradas para gozar contigo. Quando lhes pedes para parar, riem-se e dizem que «não tens sentido de humor». O que está a acontecer e como deves reagir?",
            options: [
              "É apenas uma brincadeira inocente — o melhor é rires-te também e enviares uma fotografia embaraçosa de um deles.",
              "É ciberbullying, porque continuam a magoar-te mesmo depois de dizeres que não gostas. Guarda capturas de ecrã, não discutas e conta a um adulto de confiança.",
              "Apaga logo toda a conversa para ninguém saber e espera que se cansem.",
              "Responde com insultos ainda piores para perceberem que não te deixas intimidar."
            ],
            correctIndex: 1,
            explanation:
              "Uma brincadeira acaba no instante em que alguém se sente magoado e pede para parar. Insistir no gozo é ciberbullying. Guardar capturas de ecrã ajuda os adultos a intervir, enquanto responder na mesma moeda ou apagar provas dificulta a solução."
          },
          {
            id: "s2",
            topic: "O papel de testemunha",
            scenario:
              "Um amigo reenvia-te uma fotografia embaraçosa de uma colega tirada no balneário da escola, que está a circular rapidamente, e escreve: «Passa isto adiante, tem imensa piada.» O que fazes?",
            options: [
              "Envias apenas aos teus dois melhores amigos, porque eles prometem não mostrar a ninguém.",
              "Respondes com um emoji a rir para não pareceres desmancha-prazeres, mas não reenvias a imagem.",
              "Não partilhas a fotografia, apagas o ficheiro do telemóvel, dizes ao teu amigo que isso não está certo e avisas um adulto de confiança.",
              "Ignoras a mensagem, mas manténs a fotografia guardada no telemóvel para o caso de precisar."
            ],
            correctIndex: 2,
            explanation:
              "Partilhar uma imagem humilhante — sobretudo de um balneário — agrava a agressão e viola a privacidade da colega. Basta uma testemunha recusar a partilha e avisar um adulto para proteger a vítima."
          },
          {
            id: "s3",
            topic: "Insultos e ameaças anónimas",
            scenario:
              "Um perfil anónimo começa a deixar comentários cruéis nos teus vídeos e ameaça por mensagem privada espalhar boatos sobre ti na escola. Qual é a atitude mais segura?",
            options: [
              "Não respondas; faz capturas de ecrã das mensagens e do perfil, bloqueia e denuncia a conta e mostra tudo aos teus pais ou a um professor.",
              "Cria uma conta falsa para tentares descobrir quem é e vingares-te.",
              "Escreve uma mensagem longa a explicar quanto te magoa e a pedir-lhe por favor que pare.",
              "Apaga todas as tuas contas nas redes sociais e não contes a ninguém."
            ],
            correctIndex: 0,
            explanation:
              "Não alimentes quem te assedia sob anonimato. O procedimento seguro é: guardar provas (capturas de ecrã com o nome de utilizador), bloquear e denunciar o perfil e pedir apoio a um adulto."
          },
          {
            id: "s4",
            topic: "Privacidade e palavras-passe",
            scenario:
              "O teu melhor amigo pede-te a palavra-passe da tua conta numa rede social, dizendo que «os verdadeiros amigos não têm segredos». O que fazes?",
            options: [
              "Dás-lhe a palavra-passe para não pensar que desconfias — depois podes sempre mudá-la.",
              "Partilhas a tua palavra-passe apenas se ele também te der a dele.",
              "Deixas a tua conta com sessão iniciada no telemóvel dele sem lhe dizeres a palavra-passe.",
              "Recusas com educação — a palavra-passe é como a chave de casa e não se partilha com ninguém, nem com o melhor amigo."
            ],
            correctIndex: 3,
            explanation:
              "A amizade verdadeira respeita a privacidade. Mesmo amizades muito próximas podem ter desentendimentos, e quem tem acesso à tua conta pode publicar ofensas em teu nome ou aceder às tuas mensagens privadas."
          },
          {
            id: "s5",
            topic: "Pressão para fotografias íntimas",
            scenario:
              "Alguém que conheceste online e diz ter a tua idade pede-te uma fotografia íntima e promete apagá-la de imediato. Quando hesitas, começa a pressionar-te. O que fazes?",
            options: [
              "Envias uma fotografia sem mostrar a cara, porque assim ninguém te reconhece.",
              "Não envias nenhuma fotografia, terminas logo a conversa, bloqueias o perfil e contas de imediato aos teus pais ou a um adulto de confiança.",
              "Envias numa aplicação em que as imagens desaparecem após alguns segundos.",
              "Continuas a conversar para tentar convencê-lo a gostar de ti sem fotografias."
            ],
            correctIndex: 1,
            explanation:
              "Na internet nunca tens certeza de quem está do outro lado do ecrã, e mesmo imagens «temporárias» podem ser fotografadas com outro telemóvel. Pressão para fotografias íntimas é um sinal grave de aliciamento: pára logo e pede ajuda."
          },
          {
            id: "s6",
            topic: "Pedir ajuda",
            scenario:
              "Há vários dias que tens medo de ir à escola porque um grupo de colegas te retirou do grupo de mensagens e escreve insultos sobre ti. Tens receio de contar em casa com medo de que te tirem o telemóvel. O que é melhor fazer?",
            options: [
              "Aguentar em silêncio até às férias para ninguém dizer que és queixinhas.",
              "Fingir que estás doente e faltar às aulas para os evitar.",
              "Falar com os teus pais, um professor, o psicólogo escolar ou ligar gratuitamente para a SOS Criança (116 111) — a culpa nunca é tua.",
              "Fazer tudo o que o grupo exige para ver se te aceitam de volta."
            ],
            correctIndex: 2,
            explanation:
              "Pedir ajuda é um ato de coragem, nunca de fraqueza. O ciberbullying raramente pára sozinho e a responsabilidade é sempre de quem agride. Se te custa falar logo em casa, começa por um professor ou por uma linha de apoio gratuita."
          }
        ]
      },
      parents: {
        title: "Pais e Encarregados",
        meta: "Para pais e encarregados de educação · 6 cenários",
        desc: "Identifique sinais de alerta, converse com sensibilidade, recolha provas corretamente e articule soluções eficazes com a escola.",
        topics: ["Sinais de alerta e diálogo", "Recolha correta de provas", "Articulação com a escola"],
        levels: [
          {
            min: 0,
            max: 2,
            title: "Um bom ponto de partida para reforçar estratégias",
            summary:
              "Perante o sofrimento de um filho é natural reagir com emoção, mas certas medidas podem dificultar o diálogo. Consulte as explicações abaixo para agir com serenidade."
          },
          {
            min: 3,
            max: 4,
            title: "Boa base, com alguns procedimentos a afinar",
            summary:
              "Demonstra boa sensibilidade educativa. Reveja os cenários a melhorar, sobretudo quanto à recolha de provas e à articulação com a escola."
          },
          {
            min: 5,
            max: 6,
            title: "Excelente preparação — é um porto seguro para o seu filho",
            summary:
              "Sabe preservar a confiança do seu filho, documentar os factos corretamente e colaborar com a escola de forma calma e construtiva."
          }
        ],
        tips: [
          "Não retire o telemóvel como primeira reação — o medo de perder o aparelho é a principal razão pela qual os jovens escondem o ciberbullying.",
          "Guarde sempre capturas de ecrã completas (com data, hora, nomes de utilizador e endereços URL) antes de bloquear ou denunciar.",
          "Não confronte diretamente a outra criança nem a exponha nas redes sociais; trate da situação com a escola ou as autoridades.",
          "Mantenha um interesse regular e sereno pela vida digital do seu filho ao longo de todo o ano, não apenas em crise."
        ],
        questions: [
          {
            id: "p1",
            topic: "Sinais de alerta",
            scenario:
              "O seu filho de 12 anos costumava gostar da escola, mas nas últimas duas semanas queixa-se de dores de barriga de manhã, dorme mal e fica tenso a esconder o ecrã sempre que recebe uma notificação no telemóvel. Como reagir melhor?",
            options: [
              "Esperar que adormeça, ler todas as mensagens às escondidas e confrontá-lo de imediato.",
              "Retirar-lhe o telemóvel durante um mês inteiro para acabar com o nervosismo.",
              "Num momento calmo e sem acusações, partilhar o que tem notado, mostrar preocupação genuína e abrir um espaço seguro para conversar.",
              "Não ligar — mudanças de humor e segredos com o telemóvel são normais nesta idade."
            ],
            correctIndex: 2,
            explanation:
              "Queixas físicas e ansiedade perante o telemóvel são sinais frequentes de ciberbullying. Uma abordagem serena e empática favorece a partilha, ao passo que vigiar às escondidas ou castigar fecha o diálogo."
          },
          {
            id: "p2",
            topic: "Primeira conversa após a revelação",
            scenario:
              "O seu filho ganha finalmente coragem para lhe contar que colegas o estão a insultar numa conversa de grupo e o excluíram. Qual deve ser a sua primeira reação?",
            options: [
              "Agradecer-lhe a confiança, assegurar-lhe que não tem culpa, não lhe retirar o telemóvel como castigo e analisar em conjunto, com calma, o que se está a passar.",
              "Perguntar-lhe logo o que fez aos colegas para provocarem essa reação.",
              "Eliminar de imediato todas as contas dele nas redes sociais para não receber mais mensagens.",
              "Dizer-lhe para não ligar e responder com uma provocação igual."
            ],
            correctIndex: 0,
            explanation:
              "No primeiro momento, a criança precisa de acolhimento e segurança. Retirar o telemóvel seria sentido como um castigo por ter pedido ajuda, aumentando o risco de silêncio no futuro."
          },
          {
            id: "p3",
            topic: "Recolha de provas",
            scenario:
              "O seu filho mostra-lhe mensagens ofensivas e um perfil falso criado para troçar dele, e quer apagar tudo de imediato para não voltar a ver. Qual é o primeiro passo correto?",
            options: [
              "Apagar logo tudo e encerrar a conta do seu filho para ter sossego imediato.",
              "Recolher primeiro provas rigorosas — capturas de ecrã completas com data, hora, nomes de utilizador e ligação (URL) — e só depois denunciar e bloquear a conta.",
              "Deixar um comentário público sob a publicação a ameaçar recorrer a advogados.",
              "Deixar a conta desbloqueada durante vários dias à espera de mensagens ainda mais graves."
            ],
            correctIndex: 1,
            explanation:
              "Sem provas preservadas, torna-se difícil à escola, à plataforma ou às autoridades atuar. Documentar o contexto completo primeiro e denunciar/bloquear logo a seguir protege o jovem de forma eficaz."
          },
          {
            id: "p4",
            topic: "Lidar com o agressor",
            scenario:
              "Descobre que as mensagens ofensivas são enviadas por um colega específico da turma do seu filho. Está naturalmente revoltado(a). Qual é o procedimento adequado?",
            options: [
              "Esperar pelo colega à saída da escola para lhe dar um sermão duro.",
              "Enviar-lhe uma mensagem intimidatória a partir da conta do seu filho.",
              "Partilhar as capturas de ecrã com o nome do colega no grupo de pais.",
              "Não confrontar diretamente o outro menor; tratar do assunto de forma objetiva com a direção da escola ou diretor de turma e, em situações graves, com as autoridades."
            ],
            correctIndex: 3,
            explanation:
              "Confrontar diretamente outro menor ou expô-lo publicamente agrava o conflito e pode gerar consequências legais para o próprio encarregado de educação. A via correta passa pela escola e pelas entidades competentes."
          },
          {
            id: "p5",
            topic: "Articulação com a escola",
            scenario:
              "Vai reportar à escola o ciberbullying praticado por colegas contra o seu filho. Como abordar a reunião para obter uma proteção real?",
            options: [
              "Pedir uma reunião presencial com o diretor de turma e a direção/psicólogo escolar, levar as provas organizadas e acordar medidas concretas e acompanhamento.",
              "Enviar um e-mail indignado a todos os encarregados de educação da turma.",
              "Exigir que a escola sente o seu filho e o agressor frente a frente para fazerem as pazes.",
              "Não envolver a escola, uma vez que as mensagens foram enviadas fora do horário letivo."
            ],
            correctIndex: 0,
            explanation:
              "Mesmo ocorrendo fora das aulas, o ciberbullying entre colegas afeta diretamente a segurança na escola, que tem o dever de intervir. Uma reunião construtiva apoiada em factos é o caminho mais eficaz."
          },
          {
            id: "p6",
            topic: "Prevenção em casa",
            scenario:
              "O seu filho vai receber o primeiro telemóvel e quer criar contas em redes sociais. O que funciona melhor como prevenção duradoura contra o ciberbullying?",
            options: [
              "Instalar uma aplicação espiã sem o conhecimento dele para ler conversas privadas.",
              "Dar-lhe total liberdade sem regras para que aprenda sozinho.",
              "Definir em conjunto regras claras e definições de privacidade, acompanhar com interesse a sua vida online e construir confiança sem medo de castigos.",
              "Proibir totalmente o acesso à internet em casa até aos 18 anos."
            ],
            correctIndex: 2,
            explanation:
              "As ferramentas de controlo parental são um apoio útil em idades mais novas, mas a proteção mais forte continua a ser o diálogo aberto, limites combinados em conjunto e a certeza de poder pedir ajuda a tempo."
          }
        ]
      },
      teachers: {
        title: "Docentes",
        meta: "Para professores e direções escolares · 6 cenários",
        desc: "Práticas de prevenção em sala de aula, entrevistas separadas, comunicação com encarregados de educação e deveres legais e éticos.",
        topics: ["Prevenção no grupo turma", "Procedimento e diálogo com famílias", "Dimensão legal e ética"],
        levels: [
          {
            min: 0,
            max: 2,
            title: "Recomendamos rever os protocolos de atuação da escola",
            summary:
              "Na gestão do ciberbullying, os detalhes metodológicos são decisivos: audições separadas, registo factual e articulação imediata com a equipa de apoio."
          },
          {
            min: 3,
            max: 4,
            title: "Boa base metodológica, com pontos a consolidar",
            summary:
              "A maioria das suas decisões segue boas práticas. Reveja os cenários assinalados, sobretudo no dever de comunicação legal e na recuperação da turma."
          },
          {
            min: 5,
            max: 6,
            title: "Atuação profissional, metódica e protetora",
            summary:
              "Protege a vítima contra vitimização secundária, envolve corretamente as famílias e as autoridades e promove a recuperação saudável da turma."
          }
        ],
        tips: [
          "Nunca promova confrontos diretos nem mediações conjuntas entre vítima e agressor — realize sempre conversas separadas.",
          "Registe os factos com rigor e envolva sem demora o diretor de turma, os serviços de psicologia e a direção da escola.",
          "Reúna separadamente com os encarregados de educação da vítima e do agressor, com base em factos verificados e sem rótulos.",
          "Perante indícios de crime (extorsão, partilha de imagens íntimas de menores), comunique às autoridades policiais e à CPCJ — nunca resolva apenas internamente."
        ],
        questions: [
          {
            id: "t1",
            topic: "Prevenção na turma",
            scenario:
              "No início do ano letivo pretende reforçar a prevenção do ciberbullying e uma comunicação digital respeitosa na turma. Qual a abordagem mais eficaz a longo prazo?",
            options: [
              "Exibir uma única vez um vídeo chocante sobre ciberbullying e dar o tema por encerrado.",
              "Construir com os alunos regras de convivência online, trabalhar regularmente a empatia e o papel ativo das testemunhas e divulgar canais seguros de pedido de ajuda.",
              "Proibir os alunos de terem grupos de mensagens da turma fora da escola.",
              "Confiar apenas no regulamento interno afixado no corredor."
            ],
            correctIndex: 1,
            explanation:
              "Ações pontuais baseadas no medo ou proibições fora do espaço escolar têm baixo impacto. O trabalho contínuo sobre o clima de turma, normas construídas em conjunto e a ativação das testemunhas geram resultados consistentes."
          },
          {
            id: "t2",
            topic: "Primeiros passos na deteção",
            scenario:
              "Durante o intervalo, uma aluna mostra-lhe o grupo de mensagens da turma onde vários colegas estão a troçar dela repetidamente com fotografias manipuladas. Qual é o procedimento imediato correto?",
            options: [
              "Ler as mensagens em voz alta na aula seguinte para envergonhar os responsáveis.",
              "Aconselhar a aluna a ignorar as mensagens e sair do grupo, resolvendo assim a questão.",
              "Chamar logo os suspeitos ao corredor e confrontá-los sem preparação.",
              "Garantir segurança e apoio à aluna, documentar cuidadosamente as provas (data, hora, contexto) e informar de imediato a direção da escola e a equipa de apoio/psicologia."
            ],
            correctIndex: 3,
            explanation:
              "As prioridades imediatas são proteger a aluna e preservar a evidência factual. Expor o caso perante a turma ou confrontar os autores sem plano aumenta o risco de retaliação e de eliminação das provas."
          },
          {
            id: "t3",
            topic: "Metodologia de averiguação",
            scenario:
              "Tem indícios de ciberbullying entre alunos da turma. Um colega sugere sentar a vítima e o alegado agressor frente a frente na sala de professores «para conversarem e fazerem as pazes». Como deve proceder?",
            options: [
              "Recusar o confronto direto — realizar conversas individuais separadas (primeiro com a vítima e testemunhas, só depois com os agressores) para evitar intimidação e vitimização secundária.",
              "Concordar, pois a mediação direta entre pares é a forma mais rápida de terminar com o bullying.",
              "Convocar para a mesma mesa a vítima, o agressor e ambos os encarregados de educação.",
              "Pedir à turma que vote sobre quem está a dizer a verdade."
            ],
            correctIndex: 0,
            explanation:
              "O ciberbullying envolve desequilíbrio de poder, não um conflito simétrico. Colocar vítima e agressor frente a frente expõe a vítima a intimidação; entrevistas separadas são regra metodológica indispensável."
          },
          {
            id: "t4",
            topic: "Comunicação com encarregados de educação",
            scenario:
              "A averiguação confirmou uma situação de ciberbullying na turma e importa envolver os encarregados de educação. Como conduzir esta etapa corretamente?",
            options: [
              "Contactar apenas os pais da vítima e evitar falar com a família do agressor para prevenir conflitos.",
              "Enviar um e-mail breve a ambas as famílias rotulando os alunos de «agressor» e «vítima».",
              "Agendar reuniões presenciais separadas com cada família, apresentar factos verificados sem rótulos, explicar as medidas de proteção e registar em ata os passos seguintes.",
              "Pedir aos pais da vítima que resolvam o assunto diretamente com a outra família."
            ],
            correctIndex: 2,
            explanation:
              "Reuniões separadas salvaguardam a confidencialidade e o diálogo construtivo. Basear a conversa em factos observados, sem estigmatizar, e definir compromissos escritos fortalece a colaboração escola-família."
          },
          {
            id: "t5",
            topic: "Dimensão legal e ética",
            scenario:
              "Verifica-se que circula entre alunos uma fotografia íntima de uma colega menor, acompanhada de ameaças e chantagem. Pondera-se resolver tudo apenas dentro da escola para proteger a reputação institucional. O que é correto?",
            options: [
              "Resolver discretamente com uma advertência disciplinar e reencaminhar a imagem aos docentes como prova.",
              "Proteger imediatamente a aluna, informar os encarregados de educação e comunicar o caso às autoridades policiais e à CPCJ — indícios de crime não podem ficar apenas a nível interno e material íntimo de menores nunca deve ser reencaminhado.",
              "Pedir aos alunos que apaguem a fotografia dos telemóveis sem envolver entidades externas.",
              "Esperar duas semanas para ver se a chantagem termina por si."
            ],
            correctIndex: 1,
            explanation:
              "A divulgação de imagens íntimas de menores e a extorsão configuram crimes graves. A escola tem o dever legal e ético de acionar as autoridades policiais e de proteção de menores (CPCJ); reencaminhar a imagem constitui igualmente ilícito."
          },
          {
            id: "t6",
            topic: "Recuperação do clima de turma",
            scenario:
              "O incidente agudo de ciberbullying foi travado e as medidas educativas foram aplicadas. O que deve seguir-se para uma recuperação duradoura da turma?",
            options: [
              "Encerrar o assunto e evitar voltar a falar de relações interpessoais para não reabrir o tema.",
              "Recordar publicamente o erro ao autor sempre que surja um pequeno atrito na sala.",
              "Sugerir à vítima que mude de escola para recomeçar noutro ambiente.",
              "Acompanhar continuamente a segurança da vítima, trabalhar com os serviços de psicologia na reconstrução do clima da turma e reforçar normas seguras sem humilhação pública."
            ],
            correctIndex: 3,
            explanation:
              "As medidas disciplinares, por si só, não reparam os laços na turma. A monitorização contínua do bem-estar da vítima e o trabalho estruturado com o grupo evitam reincidências e restauram a confiança."
          }
        ]
      }
    }
  },

  tr: {
    meta: {
      pageTitle: "Güvende Kal — Siber Zorbalık Önleme Testi",
      brand: "Güvende Kal",
      langGroupLabel: "Dil seçimi"
    },
    ui: {
      helpNav: "Yardım hatları",
      kicker: "Dijital Güvenlik · Siber Zorbalığı Önleme",
      heroTitle: "Gerçek hayattaki siber zorbalık durumlarında ne yaparsın?",
      heroDesc:
        "Rolünü seç ve gerçek hayattan 6 senaryoyu tamamla. Her cevaptan hemen sonra o davranışın neden güvenli veya riskli olduğunu öğreneceksin.",
      chooseRoleHeading: "Rolünüzü seçin",
      shuffleLabel: "Cevap sırasını karıştır",
      scenariosCount: "6 senaryo",
      startQuiz: "Testi başlat",
      homeHelpNote:
        "Şu anda siz veya bir çocuk siber zorbalığa mı maruz kalıyor? Ücretsiz ve gizli destek hatları hemen yanınızda.",
      openHelplinesBtn: "Yardım hatlarını göster",
      backToRoles: "Rolü değiştir",
      questionProgress: "Soru {current} / {total}",
      correctBadge: "En doğru davranış",
      wrongBadge: "Seçiminiz",
      feedbackCorrectTitle: "Doğru! Güvenli yaklaşım",
      feedbackWrongTitle: "Dikkat, daha güvenli bir yol var",
      nextQuestion: "Sonraki soru",
      showResults: "Sonuçları gör",
      keyboardHint: "İpucu: Seçmek için 1–4 tuşlarını, devam etmek için Enter tuşunu kullanabilirsiniz.",
      scoreLabel: "Toplam puan",
      tryAgain: "Tekrar dene",
      changeRole: "Rolü değiştir",
      recommendationsTitle: "Sizin için temel öneriler",
      recommendationsSubtitle: "Günlük dijital yaşamda güvenle uygulayabileceğiniz pratik ilkeler.",
      helplinesTitle: "Destek ve Yardım Hatları (Türkiye)",
      helplinesSubtitle: "Anında rehberlik ve güvenli destek için ücretsiz resmi hatlar.",
      helplineEmergency: "Acil fiziksel tehlike veya hayati risk durumunda her zaman 112 Acil Çağrı Merkezi'ni arayın.",
      reviewTitle: "Cevaplarınızın özeti",
      filterAll: "Tümü ({count})",
      filterCorrect: "Doğru ({count})",
      filterWrong: "Gözden geçir ({count})",
      yourAnswerLabel: "Sizin cevabınız",
      bestAnswerLabel: "Önerilen yaklaşım",
      verdictCorrect: "Doğru",
      verdictWrong: "Gözden geçir",
      emptyFilter: "Bu kategoride soru bulunmuyor.",
      footerText: "Güvende Kal — etkileşimli siber zorbalık önleme testi",
      footerMeta: "5 dil · 3 hedef grup · 18 senaryo",
      closeLabel: "Kapat"
    },
    helplines: [
      {
        name: "ALO 141 — Güvenli İnternet Destek Hattı",
        desc: "BTK bünyesinde siber zorbalık, dijital güvenlik ve sosyal medya sorunları için ücretsiz danışma hattı.",
        phone: "141",
        web: "internetyardim.org.tr",
        url: "https://www.internetyardim.org.tr"
      },
      {
        name: "ALO 183 — Sosyal Destek Hattı",
        desc: "Aile ve Sosyal Hizmetler Bakanlığı'nın çocuklar ve aileler için 7/24 ücretsiz destek ve yönlendirme hattı.",
        phone: "183",
        web: "aile.gov.tr",
        url: "https://www.aile.gov.tr"
      },
      {
        name: "İhbar Web",
        desc: "Yasa dışı veya zararlı çevrim içi içerikleri resmi olarak bildirme portalı.",
        phone: "",
        web: "ihbarweb.org.tr",
        url: "https://www.ihbarweb.org.tr"
      }
    ],
    roles: {
      students: {
        title: "Öğrenciler",
        meta: "Çocuklar ve gençler için · 6 senaryo",
        desc: "Şaka ile siber zorbalığı ayırt et, mağdur ya da tanık olduğunda nasıl davranacağını ve kimden yardım isteyeceğini öğren.",
        topics: ["Mağdur ve tanık olarak tepki", "Şifre ve gizlilik koruması", "Yardım isteme yolları"],
        levels: [
          {
            min: 0,
            max: 2,
            title: "İyi bir başlangıç — tekrar denemeye değer",
            summary:
              "Çevrim içi ortamda işler hızla karışabilir. Aşağıdaki açıklamaları incele; bir dahaki sefere kendini nasıl koruyacağını çok daha net bileceksin."
          },
          {
            min: 3,
            max: 4,
            title: "Sağlam bir temel, birkaç detayı güçlendirebilirsin",
            summary:
              "Risklerin çoğunu doğru fark ediyorsun. Kaçırdığın senaryolara göz atmak akran baskısı karşısında seni daha da güçlendirecek."
          },
          {
            min: 5,
            max: 6,
            title: "Harika! Dijital dünyada kendini korumayı biliyorsun",
            summary:
              "Hem kendini hem arkadaşlarını nasıl koruyacağını, kanıt saklamayı ve çekinmeden yardım istemeyi biliyorsun. Sınıfın için harika bir örneksin."
          }
        ],
        tips: [
          "Hakaretlere cevap verme — zorbalar genellikle öfkeli bir tepki görmek ister.",
          "Bir hesabı engellemeden veya silmeden önce mutlaka ekran görüntüsü alarak kanıt sakla.",
          "Birini küçük düşüren fotoğraf veya mesajları asla iletme — tanık olarak zorbalığı durdurma gücün var.",
          "Ailene, öğretmenine, okul rehber öğretmenine anlat veya ücretsiz ALO 141 / ALO 183 hatlarından destek al."
        ],
        questions: [
          {
            id: "s1",
            topic: "Şaka mı, siber zorbalık mı?",
            scenario:
              "Sınıf grubunda bazı arkadaşların bir haftadır seninle dalga geçen düzenlenmiş fotoğraflar paylaşıyor. Durmalarını istediğinde «şakadan anlamıyorsun» diye gülüyorlar. Burada ne oluyor ve ne yapmalısın?",
            options: [
              "Zararsız bir şaka — sen de gülüp onlardan birinin utandırıcı fotoğrafını gruba at.",
              "İstemediğini söylediğin hâlde seni tekrar tekrar üzdükleri için bu siber zorbalıktır. Ekran görüntüsü al, tartışmaya girme ve güvendiğin bir yetişkine anlat.",
              "Kimse görmesin diye tüm sohbeti hemen sil ve sıkılıp bırakmalarını bekle.",
              "Korkmadığını göstermek için onlara daha ağır hakaretlerle karşılık ver."
            ],
            correctIndex: 1,
            explanation:
              "Bir taraf incinip «dur» dediği anda şaka biter. Tekrarlanan alay etme davranışı siber zorbalıktır. Ekran görüntülerini saklayıp bir yetişkinden destek almak en güvenli yoldur."
          },
          {
            id: "s2",
            topic: "Tanık olarak sorumluluk",
            scenario:
              "Bir arkadaşın, soyunma odasında çekilmiş ve okulda hızla yayılan bir sınıf arkadaşının utandırıcı fotoğrafını sana gönderip «Çok komik, sen de başkalarına at» yazıyor. Ne yaparsın?",
            options: [
              "Sadece en yakın iki arkadaşına gönderirsin, onlar kimseye söylemez.",
              "Gruba uymak için gülen emoji atarsın ama fotoğrafı başkasına yollamazsın.",
              "Fotoğrafı kimseyle paylaşmaz, telefonundan siler, arkadaşına bunun yanlış olduğunu söyler ve güvendiğin bir yetişkine haber verirsin.",
              "Mesajı görmezden gelir ama fotoğrafı ne olur ne olmaz diye telefonunda saklarsın."
            ],
            correctIndex: 2,
            explanation:
              "Küçük düşürücü (özellikle soyunma odası gibi özel alanlarda çekilmiş) bir fotoğrafı iletmek zorbalığa ortak olmak ve mahremiyeti ihlal etmektir. Tek bir tanığın bile paylaşımı reddedip yetişkine haber vermesi büyük fark yaratır."
          },
          {
            id: "s3",
            topic: "Anonim hakaret ve tehditler",
            scenario:
              "Anonim bir hesap videolarının altına kırıcı yorumlar yazmaya başlıyor ve özel mesajda okulda hakkında dedikodu yaymakla tehdit ediyor. En güvenli adım nedir?",
            options: [
              "Cevap verme; mesajların ve profilin ekran görüntüsünü al, hesabı engelle ve şikâyet et, durumu ailenle veya öğretmeninle paylaş.",
              "Sahte bir hesap açıp kim olduğunu bulmaya çalış ve intikam al.",
              "Ne kadar üzüldüğünü anlatan uzun bir mesaj yazıp durması için yalvar.",
              "Tüm sosyal medya hesaplarını kapat ve kimseye bir şey söyleme."
            ],
            correctIndex: 0,
            explanation:
              "Anonim zorbalarla tartışmaya girmek onları besler. Güvenli sıra şudur: kanıtları kaydet (mesaj ve kullanıcı adı), hesabı engelle ve bildir, hemen güvendiğin bir yetişkinden destek al."
          },
          {
            id: "s4",
            topic: "Şifre ve gizlilik",
            scenario:
              "En yakın arkadaşın «gerçek arkadaşlar arasında sır olmaz» diyerek sosyal medya hesabının şifresini istiyor. Ne yaparsın?",
            options: [
              "Kırılmasın diye şifreni verirsin, nasıl olsa sonra değiştirebilirsin.",
              "Sadece o da kendi şifresini verirse paylaşırsın.",
              "Şifreyi vermeden onun telefonunda hesabını açık bırakırsın.",
              "Nazikçe reddedersin — şifre evin anahtarı gibidir, en yakın arkadaşla bile paylaşılmaz."
            ],
            correctIndex: 3,
            explanation:
              "Gerçek arkadaşlık kişisel sınırlara saygı duyar. En yakın arkadaşlıklar bile zamanla bozulabilir ve hesabına erişen biri senin adına başkalarına zarar verebilir ya da özel mesajlarını paylaşabilir."
          },
          {
            id: "s5",
            topic: "Özel fotoğraf baskısı",
            scenario:
              "İnternetten tanıştığın ve senin yaşında olduğunu söyleyen biri özel bir fotoğrafını istiyor ve hemen sileceğine söz veriyor. Tereddüt edince baskı yapmaya başlıyor. Ne yaparsın?",
            options: [
              "Yüzün görünmeyecek şekilde bir fotoğraf gönderirsin, nasıl olsa kimse tanımaz.",
              "Hiçbir fotoğraf göndermez, sohbeti hemen bitirir, hesabı engeller ve durumu vakit kaybetmeden ailene ya da güvendiğin bir yetişkine anlatırsın.",
              "Birkaç saniye sonra kaybolan mesaj özelliğiyle gönderirsin.",
              "Fotoğrafsız da seni sevmesi için sohbete devam edip onu ikna etmeye çalışırsın."
            ],
            correctIndex: 1,
            explanation:
              "Karşındaki kişinin gerçekten kim olduğunu bilemezsin ve «kaybolan» görüntüler bile başka bir telefonla çekilebilir. Özel fotoğraf baskısı ciddi bir istismar belirtisidir; iletişimi hemen kes ve bir yetişkine söyle."
          },
          {
            id: "s6",
            topic: "Yardım istemek",
            scenario:
              "Bir grup sınıf arkadaşın seni gruptan atıp hakkında kırıcı şeyler yazdığı için günlerdir okula gitmekten korkuyorsun. Ailen telefonunu elinden alır diye eve söylemeye çekiniyorsun. En doğrusu nedir?",
            options: [
              "İspiyoncu demesinler diye tatile kadar sessizce katlanmak.",
              "Onlarla karşılaşmamak için hasta numarası yapıp okula gitmemek.",
              "Ailenle, bir öğretmeninle, rehber öğretmenle konuşmak ya da ücretsiz ALO 141 / ALO 183 hattını aramak — yaşananlar senin suçun değil.",
              "Seni gruba geri alsınlar diye ne isterlerse yapmak."
            ],
            correctIndex: 2,
            explanation:
              "Yardım istemek ispiyonculuk değil cesarettir. Siber zorbalık kendiliğinden nadiren biter ve sorumluluk her zaman zarar verendedir. Evde konuşmakta zorlanıyorsan önce bir öğretmen veya rehberlik servisiyle başlayabilirsin."
          }
        ]
      },
      parents: {
        title: "Ebeveynler",
        meta: "Anne, baba ve veliler için · 6 senaryo",
        desc: "Çocuğunuzdaki uyarı işaretlerini fark edin, yargılamadan iletişim kurun, kanıtları doğru saklayın ve okulla iş birliği yapın.",
        topics: ["Uyarı işaretleri ve hassas iletişim", "Kanıtların doğru saklanması", "Okul iş birliği ve önleme"],
        levels: [
          {
            min: 0,
            max: 2,
            title: "Doğru adımları öğrenmek için iyi bir başlangıç",
            summary:
              "Çocuğunuz zarar gördüğünde refleksle verilen bazı tepkiler iletişimi kapatabilir. Sakin ve etkili adımlar için aşağıdaki açıklamaları inceleyin."
          },
          {
            min: 3,
            max: 4,
            title: "İyi bir temel, birkaç noktayı pekiştirebilirsiniz",
            summary:
              "Ebeveyn yaklaşımınız genel olarak destekleyici. Kanıt toplama ve okul süreciyle ilgili gözden geçirilecek sorulara bakmanız faydalı olacaktır."
          },
          {
            min: 5,
            max: 6,
            title: "Mükemmel hazırlık — çocuğunuz için güvenli bir dayanak noktasısınız",
            summary:
              "Çocuğunuzun güvenini korumayı, kanıtları eksiksiz belgelemeyi ve okulla yapıcı biçimde ilerlemeyi çok iyi biliyorsunuz."
          }
        ],
        tips: [
          "İlk tepki olarak çocuğunuzun telefonunu elinden almayın — cihazını kaybetme korkusu çocukların zorbalığı saklamasının en büyük nedenidir.",
          "İçeriği şikâyet edip engellemeden önce tarih, saat, kullanıcı adı ve bağlantıyı (URL) içeren tam ekran görüntüleri kaydedin.",
          "Diğer çocukla doğrudan yüzleşmeyin veya sosyal medyada ifşa etmeyin; süreci okul yönetimi ve gerekirse yetkili mercilerle yürütün.",
          "Çocuğunuzun dijital dünyasına yalnızca kriz anında değil, yıl boyunca yargılamadan ilgi gösterin."
        ],
        questions: [
          {
            id: "p1",
            topic: "Uyarı işaretleri",
            scenario:
              "12 yaşındaki çocuğunuz eskiden okula severek giderken son iki haftadır sabahları karın ağrısı çekiyor, uykusu bozuldu ve telefonuna her bildirim geldiğinde gerilip ekranı saklıyor. En doğru ilk adım nedir?",
            options: [
              "Uyumasını bekleyip gizlice tüm mesajlarını okumak ve hemen hesap sormak.",
              "Rahatlasın diye telefonuna bir ay boyunca el koymak.",
              "Sakin bir anda suçlamadan gözlemlerinizi paylaşmak, endişenizi sevgiyle dile getirmek ve konuşmak için güvenli bir alan açmak.",
              "Üzerinde durmamak — bu yaşta ruh hâli değişimleri ve gizlilik normaldir."
            ],
            correctIndex: 2,
            explanation:
              "Psikosomatik yakınmalar ve telefon bildirimlerinden kaygı duymak siber zorbalığın yaygın belirtilerindendir. Yargılamayan ve destekleyici bir sohbet güveni artırır; gizli kontrol veya ceza çocuğu içine kapatır."
          },
          {
            id: "p2",
            topic: "İlk konuşma",
            scenario:
              "Çocuğunuz sonunda sınıf arkadaşlarının grup sohbetinde kendisiyle alay ettiğini ve onu gruptan çıkardığını itiraf ediyor. İlk tepkiniz ne olmalıdır?",
            options: [
              "Size güvendiği için teşekkür etmek, bunun kendi suçu olmadığını vurgulamak, telefonunu ceza gibi elinden almadan durumu birlikte sakin biçimde incelemek.",
              "Arkadaşlarını kızdıracak ne yaptığını hemen sorgulamak.",
              "Bir daha mesaj gelmemesi için tüm sosyal medya hesaplarını anında silmek.",
              "Büyütmemesini söyleyip aynı sertlikte karşılık vermesini önermek."
            ],
            correctIndex: 0,
            explanation:
              "Çocuğun ilk anda duyduğu en temel ihtiyaç kabul edilmek ve güvende hissetmektir. Telefonun alınması yardım istediği için cezalandırıldığı algısını yaratır."
          },
          {
            id: "p3",
            topic: "Kanıtların saklanması",
            scenario:
              "Çocuğunuz size hakaret içeren mesajları ve kendisiyle alay eden sahte bir hesabı gösteriyor; bir daha görmemek için her şeyi hemen silmek istiyor. İlk olarak ne yaparsınız?",
            options: [
              "Hemen her şeyi silip çocuğunuzun hesabını kapatırsınız.",
              "Önce tarih, saat, kullanıcı adları ve bağlantıyı (URL) içeren tam ekran görüntüleriyle kanıtları saklar, ardından hesabı şikâyet edip engellersiniz.",
              "Ebeveyn olarak gönderilerin altına hukuki işlem başlatacağınızı yazan herkese açık bir yorum bırakırsınız.",
              "Daha ağır mesajlar gelir mi diye hesabı birkaç gün engellemeden beklersiniz."
            ],
            correctIndex: 1,
            explanation:
              "Saklanmış kanıt olmadan okulun, platformun veya emniyet birimlerinin işlem yapması zorlaşır. Önce eksiksiz belgelemek, hemen ardından bildirmek ve engellemek en güvenli sıradır."
          },
          {
            id: "p4",
            topic: "Zorbalığı yapan öğrenciye yaklaşım",
            scenario:
              "Hakaret mesajlarını çocuğunuzun sınıfından belirli bir öğrencinin gönderdiğini öğreniyorsunuz. Haklı olarak öfkelisiniz. Doğru yol hangisidir?",
            options: [
              "Okul çıkışında o öğrenciyi bekleyip sert bir uyarıda bulunmak.",
              "Çocuğunuzun hesabından o öğrenciye korkutucu bir mesaj yazmak.",
              "Ekran görüntülerini öğrencinin adıyla birlikte veli grubunda paylaşmak.",
              "Diğer çocukla doğrudan temas kurmamak; durumu sakin ve olgulara dayalı biçimde okul yönetimi/rehberlik servisiyle ve ağır durumlarda emniyetle çözmek."
            ],
            correctIndex: 3,
            explanation:
              "Başka bir çocukla doğrudan yüzleşmek veya onu ifşa etmek çatışmayı tırmandırır ve veliyi hukuki açıdan zor durumda bırakabilir. Doğru yöntem okul ve yetkili kurumlar üzerinden ilerlemektir."
          },
          {
            id: "p5",
            topic: "Okul ile iş birliği",
            scenario:
              "Sınıf arkadaşlarının çocuğunuza uyguladığı siber zorbalığı okul ile görüşmeye hazırlanıyorsunuz. Sürecin etkili olması için nasıl yaklaşmalısınız?",
            options: [
              "Sınıf öğretmeni ve okul rehberlik servisiyle yüz yüze görüşme talep etmek, hazırladığınız kanıtları sunmak ve somut koruma ile takip adımları üzerinde anlaşmak.",
              "Sınıftaki tüm velilere öfkeli bir toplu mesaj atarak olayı duyurmak.",
              "Okuldan çocuğunuz ile zorbalığı yapan öğrenciyi aynı masaya oturtup barıştırmasını istemek.",
              "Mesajlar okul saatleri dışında geldiği için okulu hiç haberdar etmemek."
            ],
            correctIndex: 0,
            explanation:
              "Mesajlar okul dışında gönderilse bile sınıf içi güvenliği doğrudan etkiler ve okulun müdahale sorumluluğu vardır. Kanıtlarla desteklenen yapıcı bir görüşme en etkili korumayı sağlar."
          },
          {
            id: "p6",
            topic: "Evde kalıcı önleme",
            scenario:
              "Çocuğunuz ilk akıllı telefonunu alıyor ve sosyal medya uygulamalarına katılmak istiyor. Siber zorbalığa karşı uzun vadede en etkili önlem nedir?",
            options: [
              "Çocuğunuzun haberi olmadan gizli takip yazılımı kurup tüm özel sohbetlerini okumak.",
              "Kendi sorumluluğunu öğrensin diye hiç kural koymadan tam özgürlük tanımak.",
              "Birlikte anlaşılır kurallar ve gizlilik ayarları belirlemek, çevrim içi dünyasıyla düzenli ilgilenmek ve ceza korkusu olmadan yardım isteyebileceği güven ilişkisini kurmak.",
              "18 yaşına kadar evde internet kullanımını tamamen yasaklamak."
            ],
            correctIndex: 2,
            explanation:
              "Yaşa uygun güvenlik ayarları faydalı bir destektir; ancak en güçlü koruma açık iletişim, birlikte oluşturulan kurallar ve çocuğun sorun yaşadığında erken gelebileceğini bilmesidir."
          }
        ]
      },
      teachers: {
        title: "Öğretmenler",
        meta: "Eğitimciler ve okul yöneticileri için · 6 senaryo",
        desc: "Sınıf içi önleme çalışmaları, ayrı görüşme metodolojisi, veli iletişimi ve okulun hukuki-etik sorumlulukları.",
        topics: ["Sınıf iklimi ve önleme", "Güvenli inceleme ve veli iletişimi", "Hukuki ve etik sorumluluklar"],
        levels: [
          {
            min: 0,
            max: 2,
            title: "Okul koruma protokollerini tazelemekte fayda var",
            summary:
              "Siber zorbalık vakalarında yöntem ayrıntıları belirleyicidir: yüzleştirme yapmadan ayrı görüşmeler, zamanında belgeleme ve rehberlik servisiyle iş birliği."
          },
          {
            min: 3,
            max: 4,
            title: "İyi bir mesleki temel, pekiştirilecek birkaç nokta var",
            summary:
              "Yaklaşımınız genel olarak doğru. Özellikle bildirim yükümlülüğü ve olay sonrası sınıf iklimini onarma adımlarındaki açıklamaları inceleyin."
          },
          {
            min: 5,
            max: 6,
            title: "Profesyonel, yöntemli ve koruyucu yaklaşım",
            summary:
              "Mağduru ikincil örselenmeden koruyor, veliler ve yetkili birimlerle doğru iletişim kuruyor ve sınıfın uzun vadeli güvenliğini gözetiyorsunuz."
          }
        ],
        tips: [
          "Mağdur ile zorbalığı yapan öğrenciyi asla aynı görüşmede yüzleştirmeyin — görüşmeleri her zaman ayrı yürütün.",
          "Bulguları nesnel biçimde kaydedin ve vakit kaybetmeden okul rehberlik servisi ile okul yönetimini sürece dâhil edin.",
          "Mağdurun ve failin velileriyle ayrı ayrı görüşün; etiketleme yapmadan doğrulanmış olgulara odaklanın.",
          "Suç unsuru içeren durumlarda (şantaj, çocuklara ait mahrem görüntü paylaşımı) olayı yalnızca okul içinde kapatmayın; emniyet ve çocuk koruma mercilerine bildirin."
        ],
        questions: [
          {
            id: "t1",
            topic: "Sınıf içi önleme",
            scenario:
              "Eğitim yılının başında sınıfınızda siber zorbalığı önlemek ve sağlıklı dijital iletişim kültürü oluşturmak istiyorsunuz. Uzun vadede en etkili yaklaşım hangisidir?",
            options: [
              "Siber zorbalığın sonuçlarını gösteren korkutucu tek bir video izletip konuyu o yıl için kapatmak.",
              "Öğrencilerle birlikte çevrim içi iletişim kuralları oluşturmak, rehberlik saatlerinde empati ve tanık sorumluluğunu düzenli çalışmak ve güvenli yardım kanallarını açıkça göstermek.",
              "Öğrencilerin okul dışındaki sınıf sohbet gruplarını tamamen yasaklamak.",
              "Yalnızca panoda asılı okul disiplin kurallarına güvenmek."
            ],
            correctIndex: 1,
            explanation:
              "Tek seferlik korkutucu etkinlikler veya okul dışında denetlenemeyen yasaklar kalıcı etki yaratmaz. Sürekli sınıf iklimi çalışması, ortak kurallar ve tanıkların güçlendirilmesi en etkili yöntemdir."
          },
          {
            id: "t2",
            topic: "Tespit anında ilk adımlar",
            scenario:
              "Teneffüste bir kız öğrenci, sınıf grubunda birkaç arkadaşının düzenlenmiş fotoğraflarla kendisiyle sürekli alay ettiğini telefonundan gösteriyor. Hemen ne yapmalısınız?",
            options: [
              "Bir sonraki derste mesajları tüm sınıfa okuyup sorumluların utanmasını sağlamak.",
              "Öğrenciye mesajları önemsemeyip gruptan çıkmasını, böylece sorunun çözüleceğini söylemek.",
              "Şüpheli öğrencileri hemen koridora çağırıp hazırlıksız biçimde sertçe sorgulamak.",
              "Öğrencinin güvenliğini ve duygusal desteğini sağlamak, kanıtları özenle belgelemek (tarih, saat, bağlam) ve vakit kaybetmeden rehberlik servisi ile okul yönetimini bilgilendirmek."
            ],
            correctIndex: 3,
            explanation:
              "İlk öncelik öğrencinin güvenliği ve kanıtların korunmasıdır. Vakayı sınıfta açığa vurmak veya plansız müdahale etmek misillemeye ve dijital kanıtların silinmesine yol açabilir."
          },
          {
            id: "t3",
            topic: "Görüşme metodolojisi",
            scenario:
              "Sınıfınızda öğrenciler arasında siber zorbalık şüphesi var. Bir meslektaşınız mağdur ile şüpheli öğrenciyi öğretmenler odasında karşı karşıya oturtup «konuşup el sıkışmalarını» öneriyor. Nasıl davranırsınız?",
            options: [
              "Yüzleştirmeyi reddedersiniz — korkutma ve ikincil örselenmeyi önlemek için (önce mağdur ve tanıklar, ardından fail ile) ayrı bireysel görüşmeler yürütürsünüz.",
              "Kabul edersiniz, çünkü akran arabuluculuğu ve el sıkışma zorbalığı çözmenin en hızlı yoludur.",
              "Mağduru, faili ve her iki aileyi aynı masada toplarsınız.",
              "Kimin haklı olduğuna sınıfın oylamayla karar vermesini istersiniz."
            ],
            correctIndex: 0,
            explanation:
              "Siber zorbalık eşit taraflar arası bir anlaşmazlık değil, güç dengesizliğidir. Doğrudan yüzleştirme veya arabuluculuk mağduru baskı altında bırakır; ayrı görüşmeler temel mesleki standarttır."
          },
          {
            id: "t4",
            topic: "Velilerle iletişim",
            scenario:
              "İnceleme sonucunda sınıfta siber zorbalık doğrulandı ve velilerle görüşme aşamasına gelindi. Yöntemsel olarak doğru yaklaşım nedir?",
            options: [
              "Yalnızca mağdurun velisini bilgilendirmek; çatışma çıkmasın diye diğer aileyi aramamak.",
              "Her iki aileye çocuklarını «zorba» veya «mağdur» diye etiketleyen kısa bir mesaj göndermek.",
              "Mağdurun ve failin velilerini ayrı yüz yüze görüşmelere davet etmek, etiketlemeden doğrulanmış olguları aktarmak, alınan önlemleri açıklamak ve sonraki adımları tutanak altına almak.",
              "Mağdurun velisinden sorunu diğer aileyle kendi aralarında çözmesini istemek."
            ],
            correctIndex: 2,
            explanation:
              "Ayrı görüşmeler gizliliği ve sakin iletişimi korur. Kişilik etiketleri yerine somut davranışlara dayanmak, koruyucu planı netleştirmek ve yazılı kayıt tutmak iş birliğini güçlendirir."
          },
          {
            id: "t5",
            topic: "Hukuki ve etik boyut",
            scenario:
              "Öğrenciler arasında reşit olmayan bir sınıf arkadaşının mahrem fotoğrafının tehdit ve şantajla yayıldığını öğreniyorsunuz. Okulun itibarı zarar görmesin diye konunun yalnızca kurum içinde çözülmesi gündeme geliyor. Doğrusu nedir?",
            options: [
              "Sadece disiplin uyarısıyla sessizce kapatmak ve kanıt olsun diye fotoğrafı diğer öğretmenlere iletmek.",
              "Öğrencinin güvenliğini derhâl sağlamak, velileri bilgilendirmek ve durumu emniyet birimleri ile çocuk koruma mercilerine bildirmek — suç şüphesi yalnızca kurum içinde kapatılamaz ve mahrem görüntü asla iletilemez.",
              "Öğrencilerden fotoğrafı telefonlarından silmelerini isteyip resmî kurumlara haber vermemek.",
              "Şantajın kendiliğinden bitip bitmeyeceğini görmek için iki hafta beklemek."
            ],
            correctIndex: 1,
            explanation:
              "Çocuklara ait mahrem görüntülerin yayılması ve şantaj ağır suç kapsamındadır. Okulun çocuğu koruma ve yetkili mercilere bildirim yükümlülüğü vardır; ayrıca bu tür bir görüntüyü iletmek de suç teşkil eder."
          },
          {
            id: "t6",
            topic: "Sınıf ikliminin onarılması",
            scenario:
              "Akut siber zorbalık olayı durduruldu ve gerekli eğitsel tedbirler uygulandı. Sınıfın kalıcı olarak iyileşmesi için ne yapılmalıdır?",
            options: [
              "Konuyu tamamen kapatmak ve unutulması için sınıfta akran ilişkilerine bir daha değinmemek.",
              "Küçük bir tartışma çıktığında sorumlunun geçmiş hatasını sınıf önünde hatırlatmak.",
              "Mağdur öğrenciye başka bir okula nakil olmasını önermek.",
              "Mağdurun güvenliğini düzenli izlemek, rehberlik servisiyle birlikte sınıf iklimini onaran çalışmalar yürütmek ve kimseyi rencide etmeden güvenli grup normlarını güçlendirmek."
            ],
            correctIndex: 3,
            explanation:
              "Disiplin işlemi tek başına bozulan sınıf güvenini onarmaz. Mağdurun düzenli takibi ve tüm sınıfla yürütülen yapılandırılmış önleme çalışmaları tekrarları engeller."
          }
        ]
      }
    }
  }
};

/* =========================================================================
   APLIKAČNÍ STAV A LOGIKA (čistý JavaScript bez externích knihoven)
   ========================================================================= */
const ROLE_ORDER = ["students", "parents", "teachers"];
const LETTERS = ["A", "B", "C", "D"];

const appState = {
  lang: "en",
  view: "home", // "home" | "quiz" | "results"
  role: null, // "students" | "parents" | "teachers"
  shuffleOptions: false,
  currentIndex: 0,
  optionOrders: [], // [[0,1,2,3], ...] - zachovává pořadí i při přepnutí jazyka
  answers: [], // [originalOptionIndex | null, ...]
  reviewFilter: "all", // "all" | "correct" | "wrong"
};

const appRoot = document.getElementById("appRoot");
const brandBtn = document.getElementById("brandBtn");
const brandTitle = document.getElementById("brandTitle");
const openHelpBtn = document.getElementById("openHelpBtn");
const helpNavLabel = document.getElementById("helpNavLabel");
const langSwitcher = document.getElementById("langSwitcher");
const footerText = document.getElementById("footerText");
const footerMeta = document.getElementById("footerMeta");
const helpModal = document.getElementById("helpModal");
const closeHelpBtn = document.getElementById("closeHelpBtn");
const helpModalTitle = document.getElementById("helpModalTitle");
const helpModalSubtitle = document.getElementById("helpModalSubtitle");
const helpModalList = document.getElementById("helpModalList");
const helpModalEmergency = document.getElementById("helpModalEmergency");

function getDict() {
  return translations[appState.lang] || translations.cs;
}

function formatText(template, params) {
  return Object.keys(params).reduce(function (acc, key) {
    return acc.replace("{" + key + "}", String(params[key]));
  }, template);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function shuffleArray(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

function getRoleIcon(roleKey) {
  if (roleKey === "students") {
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>';
  }
  if (roleKey === "parents") {
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>';
  }
  return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>';
}

function getCheckIcon() {
  return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
}

function getCrossIcon() {
  return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
}

function getArrowRightIcon() {
  return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
}

function getArrowLeftIcon() {
  return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>';
}

function renderHelplineItems(helplines) {
  return helplines
    .map(function (item) {
      const phoneLink = item.phone
        ? '<a class="helpline-link tabular" href="tel:' +
          escapeHtml(item.phone.replace(/\s+/g, "")) +
          '">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' +
          escapeHtml(item.phone) +
          "</a>"
        : "";
      const webLink = item.web
        ? '<a class="helpline-link" href="' +
          escapeHtml(item.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>' +
          escapeHtml(item.web) +
          "</a>"
        : "";
      return (
        '<div class="helpline-item">' +
        '<p class="helpline-name">' + escapeHtml(item.name) + "</p>" +
        '<p class="helpline-desc">' + escapeHtml(item.desc) + "</p>" +
        '<div class="helpline-contacts">' + phoneLink + webLink + "</div>" +
        "</div>"
      );
    })
    .join("");
}

function updateChrome() {
  const t = getDict();
  document.getElementById("main-content").lang = appState.lang;
  document.title = t.meta.pageTitle + " | Digital Empathy";
  brandTitle.textContent = t.meta.brand;
  helpNavLabel.textContent = t.ui.helpNav;
  openHelpBtn.setAttribute("aria-label", t.ui.helpNav);
  langSwitcher.setAttribute("aria-label", t.meta.langGroupLabel);
  footerText.textContent = t.ui.footerText;
  footerMeta.textContent = t.ui.footerMeta;

  const langButtons = langSwitcher.querySelectorAll(".lang-btn");
  langButtons.forEach(function (btn) {
    btn.setAttribute("aria-pressed", btn.dataset.lang === appState.lang ? "true" : "false");
  });

  helpModalTitle.textContent = t.ui.helplinesTitle;
  helpModalSubtitle.textContent = t.ui.helplinesSubtitle;
  helpModalList.innerHTML = renderHelplineItems(t.helplines);
  helpModalEmergency.textContent = t.ui.helplineEmergency;
  closeHelpBtn.setAttribute("aria-label", t.ui.closeLabel);
}

function focusViewHeading() {
  const heading = appRoot.querySelector("h1");
  heading.tabIndex = -1;
  heading.focus();
}

function startRole(roleKey) {
  const questions = getDict().roles[roleKey].questions;
  appState.role = roleKey;
  appState.view = "quiz";
  appState.currentIndex = 0;
  appState.reviewFilter = "all";
  appState.answers = questions.map(function () {
    return null;
  });
  appState.optionOrders = questions.map(function (q) {
    const base = q.options.map(function (_, idx) {
      return idx;
    });
    return appState.shuffleOptions ? shuffleArray(base) : base;
  });
  render();
  focusViewHeading();
}

function selectAnswer(originalIndex) {
  if (appState.view !== "quiz" || !appState.role) return;
  if (appState.answers[appState.currentIndex] !== null) return;
  appState.answers[appState.currentIndex] = originalIndex;
  render(false);
  document.getElementById("nextQuestionBtn").focus();
}

function goNext() {
  if (appState.view !== "quiz" || !appState.role) return;
  const total = getDict().roles[appState.role].questions.length;
  if (appState.currentIndex < total - 1) {
    appState.currentIndex += 1;
    render();
    focusViewHeading();
  } else {
    appState.view = "results";
    appState.reviewFilter = "all";
    render();
    focusViewHeading();
  }
}

function goHome() {
  appState.view = "home";
  appState.role = null;
  render();
  focusViewHeading();
}

function renderHome(animate) {
  const t = getDict();
  const roleCardsHtml = ROLE_ORDER.map(function (roleKey) {
    const role = t.roles[roleKey];
    const topicsHtml = role.topics
      .map(function (topic) {
        return "<li>" + escapeHtml(topic) + "</li>";
      })
      .join("");

    return (
      '<button type="button" class="role-card" data-role="' + roleKey + '">' +
      '<span class="role-icon">' + getRoleIcon(roleKey) + "</span>" +
      '<span class="role-meta">' + escapeHtml(role.meta) + "</span>" +
      '<h3 class="role-title">' + escapeHtml(role.title) + "</h3>" +
      '<p class="role-desc">' + escapeHtml(role.desc) + "</p>" +
      '<ul class="role-topics">' + topicsHtml + "</ul>" +
      '<span class="role-cta">' +
      "<span>" + escapeHtml(t.ui.startQuiz) + "</span>" +
      getArrowRightIcon() +
      "</span>" +
      "</button>"
    );
  }).join("");

  appRoot.innerHTML =
    '<section class="' + (animate ? "view-enter" : "") + '">' +
    '<div class="quiz-intro">' +
    '<p class="kicker">' + escapeHtml(t.ui.kicker) + "</p>" +
    '<h1 class="hero-title">' + escapeHtml(t.ui.heroTitle) + "</h1>" +
    '<p class="hero-desc">' + escapeHtml(t.ui.heroDesc) + "</p>" +
    "</div>" +
    '<div class="toolbar-row">' +
    '<h2 class="section-heading">' + escapeHtml(t.ui.chooseRoleHeading) + "</h2>" +
    '<label class="toggle-control">' +
    '<input type="checkbox" id="shuffleToggleHome"' + (appState.shuffleOptions ? " checked" : "") + " />" +
    '<span class="toggle-track" aria-hidden="true"><span class="toggle-thumb"></span></span>' +
    "<span>" + escapeHtml(t.ui.shuffleLabel) + "</span>" +
    "</label>" +
    "</div>" +
    '<div class="role-grid">' + roleCardsHtml + "</div>" +
    '<div class="info-strip">' +
    '<p class="info-strip-text">' + escapeHtml(t.ui.homeHelpNote) + "</p>" +
    '<button type="button" class="btn btn-secondary" id="homeHelpBtn">' +
    escapeHtml(t.ui.openHelplinesBtn) +
    "</button>" +
    "</div>" +
    "</section>";

  appRoot.querySelectorAll(".role-card").forEach(function (card) {
    card.addEventListener("click", function () {
      startRole(card.dataset.role);
    });
  });

  const shuffleInput = document.getElementById("shuffleToggleHome");
  if (shuffleInput) {
    shuffleInput.addEventListener("change", function (e) {
      appState.shuffleOptions = e.target.checked;
    });
  }

  const homeHelpBtn = document.getElementById("homeHelpBtn");
  if (homeHelpBtn) {
    homeHelpBtn.addEventListener("click", openHelpModal);
  }
}

function renderQuiz(animate) {
  const t = getDict();
  const roleData = t.roles[appState.role];
  const questions = roleData.questions;
  const total = questions.length;
  const idx = appState.currentIndex;
  const q = questions[idx];
  const order = appState.optionOrders[idx] || [0, 1, 2, 3];
  const chosen = appState.answers[idx];
  const isAnswered = chosen !== null;
  const isCorrect = isAnswered && chosen === q.correctIndex;
  const progressPct = Math.round(((idx + (isAnswered ? 1 : 0)) / total) * 100);

  const optionsHtml = order
    .map(function (origIndex, displayPos) {
      let stateClass = "";
      let statusHtml = "";

      if (isAnswered) {
        if (origIndex === q.correctIndex) {
          stateClass = " is-correct";
          statusHtml = '<span class="option-status">' + getCheckIcon() + "<span>" + escapeHtml(t.ui.correctBadge) + "</span></span>";
        } else if (origIndex === chosen) {
          stateClass = " is-wrong";
          statusHtml = '<span class="option-status">' + getCrossIcon() + "<span>" + escapeHtml(t.ui.wrongBadge) + "</span></span>";
        } else {
          stateClass = " is-muted";
        }
      }

      return (
        '<button type="button" class="option-btn' + stateClass + '" data-orig-index="' + origIndex + '"' + (isAnswered ? " disabled" : "") + ">" +
        '<span class="option-letter" aria-hidden="true">' + LETTERS[displayPos] + "</span>" +
        "<span>" + escapeHtml(q.options[origIndex]) + "</span>" +
        statusHtml +
        "</button>"
      );
    })
    .join("");

  const feedbackHtml = isAnswered
    ? '<div class="feedback-box ' + (isCorrect ? "is-correct" : "is-wrong") + '" role="status">' +
      '<p class="feedback-title">' +
      (isCorrect ? getCheckIcon() : getCrossIcon()) +
      "<span>" + escapeHtml(isCorrect ? t.ui.feedbackCorrectTitle : t.ui.feedbackWrongTitle) + "</span>" +
      "</p>" +
      '<p class="feedback-text">' + escapeHtml(q.explanation) + "</p>" +
      "</div>"
    : "";

  const nextLabel = idx === total - 1 ? t.ui.showResults : t.ui.nextQuestion;

  appRoot.innerHTML =
    '<section class="quiz-shell ' + (animate ? "view-enter" : "") + '">' +
    '<div class="quiz-header">' +
    '<button type="button" class="btn btn-ghost" id="quizBackBtn">' +
    getArrowLeftIcon() +
    "<span>" + escapeHtml(t.ui.backToRoles) + "</span>" +
    "</button>" +
    '<div class="quiz-meta">' +
    "<span>" + escapeHtml(roleData.title) + "</span>" +
    '<span class="meta-sep" aria-hidden="true">·</span>' +
    '<span class="quiz-counter tabular">' +
    escapeHtml(formatText(t.ui.questionProgress, { current: idx + 1, total: total })) +
    "</span>" +
    "</div>" +
    "</div>" +
    '<div class="progress-track" role="progressbar" aria-valuenow="' + (idx + 1) + '" aria-valuemin="1" aria-valuemax="' + total + '">' +
    '<div class="progress-fill" style="width: ' + progressPct + '%"></div>' +
    "</div>" +
    '<article class="scenario-card">' +
    '<p class="scenario-topic">' + escapeHtml(q.topic) + "</p>" +
    '<h1 class="scenario-text" id="scenarioHeading">' + escapeHtml(q.scenario) + "</h1>" +
    '<div class="options-list">' + optionsHtml + "</div>" +
    feedbackHtml +
    '<div class="quiz-footer">' +
    '<span class="keyboard-hint">' + escapeHtml(t.ui.keyboardHint) + "</span>" +
    (isAnswered
      ? '<button type="button" class="btn btn-primary" id="nextQuestionBtn">' +
        "<span>" + escapeHtml(nextLabel) + "</span>" +
        getArrowRightIcon() +
        "</button>"
      : "") +
    "</div>" +
    "</article>" +
    "</section>";

  document.getElementById("quizBackBtn").addEventListener("click", goHome);

  appRoot.querySelectorAll(".option-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectAnswer(Number(btn.dataset.origIndex));
    });
  });

  const nextBtn = document.getElementById("nextQuestionBtn");
  if (nextBtn) {
    nextBtn.addEventListener("click", goNext);
  }
}

function renderResults(animate) {
  const t = getDict();
  const roleData = t.roles[appState.role];
  const questions = roleData.questions;
  const total = questions.length;
  let correctCount = 0;

  const reviewItems = questions.map(function (q, index) {
    const chosen = appState.answers[index];
    const ok = chosen === q.correctIndex;
    if (ok) correctCount += 1;
    return { q: q, index: index, chosen: chosen, ok: ok };
  });

  const wrongCount = total - correctCount;
  const pct = Math.round((correctCount / total) * 100);
  const level =
    roleData.levels.find(function (lvl) {
      return correctCount >= lvl.min && correctCount <= lvl.max;
    }) || roleData.levels[0];

  const levelClass = correctCount >= 5 ? "level-high" : correctCount >= 3 ? "level-mid" : "level-low";
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;

  const tipsHtml = roleData.tips
    .map(function (tip, idx) {
      return (
        '<li class="tip-item">' +
        '<span class="tip-num tabular" aria-hidden="true">' + (idx + 1) + "</span>" +
        "<span>" + escapeHtml(tip) + "</span>" +
        "</li>"
      );
    })
    .join("");

  const filteredItems = reviewItems.filter(function (item) {
    if (appState.reviewFilter === "correct") return item.ok;
    if (appState.reviewFilter === "wrong") return !item.ok;
    return true;
  });

  const reviewCardsHtml =
    filteredItems.length === 0
      ? '<div class="empty-filter">' + escapeHtml(t.ui.emptyFilter) + "</div>"
      : filteredItems
          .map(function (item) {
            const chosenText = item.chosen !== null ? item.q.options[item.chosen] : "—";
            const correctText = item.q.options[item.q.correctIndex];
            const answerRows = item.ok
              ? '<div class="review-row is-correct">' +
                '<span class="review-row-label">' + escapeHtml(t.ui.yourAnswerLabel) + "</span>" +
                "<span>" + escapeHtml(chosenText) + "</span>" +
                "</div>"
              : '<div class="review-row is-wrong">' +
                '<span class="review-row-label">' + escapeHtml(t.ui.yourAnswerLabel) + "</span>" +
                "<span>" + escapeHtml(chosenText) + "</span>" +
                "</div>" +
                '<div class="review-row is-correct">' +
                '<span class="review-row-label">' + escapeHtml(t.ui.bestAnswerLabel) + "</span>" +
                "<span>" + escapeHtml(correctText) + "</span>" +
                "</div>";

            return (
              '<article class="review-card">' +
              '<div class="review-card-top">' +
              '<span class="review-meta tabular">' +
              escapeHtml(formatText(t.ui.questionProgress, { current: item.index + 1, total: total })) +
              " · " +
              escapeHtml(item.q.topic) +
              "</span>" +
              '<span class="review-verdict ' + (item.ok ? "is-correct" : "is-wrong") + '">' +
              (item.ok ? getCheckIcon() : getCrossIcon()) +
              "<span>" + escapeHtml(item.ok ? t.ui.verdictCorrect : t.ui.verdictWrong) + "</span>" +
              "</span>" +
              "</div>" +
              '<p class="review-question">' + escapeHtml(item.q.scenario) + "</p>" +
              '<div class="review-answers">' + answerRows + "</div>" +
              '<p class="review-explanation">' + escapeHtml(item.q.explanation) + "</p>" +
              "</article>"
            );
          })
          .join("");

  appRoot.innerHTML =
    '<section class="' + (animate ? "view-enter" : "") + '">' +
    '<div class="results-header-card">' +
    '<div class="score-ring-wrap" aria-label="' + escapeHtml(t.ui.scoreLabel) + ": " + correctCount + " / " + total + '">' +
    '<svg class="score-ring-svg" viewBox="0 0 132 132" aria-hidden="true">' +
    '<circle class="score-ring-bg" cx="66" cy="66" r="' + radius + '" />' +
    '<circle class="score-ring-fg ' + levelClass + '" cx="66" cy="66" r="' + radius + '" stroke-dasharray="' + circumference.toFixed(2) + '" stroke-dashoffset="' + dashOffset.toFixed(2) + '" />' +
    "</svg>" +
    '<div class="score-ring-label">' +
    '<span class="score-big tabular">' + correctCount + " / " + total + "</span>" +
    '<span class="score-pct tabular">' + pct + " %</span>" +
    "</div>" +
    "</div>" +
    "<div>" +
    '<p class="kicker">' + escapeHtml(roleData.title) + '<span class="meta-sep" aria-hidden="true">·</span>' + escapeHtml(t.ui.scoreLabel) + "</p>" +
    '<h1 class="results-summary-title">' + escapeHtml(level.title) + "</h1>" +
    '<p class="results-summary-desc">' + escapeHtml(level.summary) + "</p>" +
    '<div class="results-actions">' +
    '<button type="button" class="btn btn-primary" id="retryBtn">' + escapeHtml(t.ui.tryAgain) + "</button>" +
    '<button type="button" class="btn btn-secondary" id="changeRoleBtn">' + escapeHtml(t.ui.changeRole) + "</button>" +
    '<label class="toggle-control" style="margin-left: 6px;">' +
    '<input type="checkbox" id="shuffleToggleResults"' + (appState.shuffleOptions ? " checked" : "") + " />" +
    '<span class="toggle-track" aria-hidden="true"><span class="toggle-thumb"></span></span>' +
    "<span>" + escapeHtml(t.ui.shuffleLabel) + "</span>" +
    "</label>" +
    "</div>" +
    "</div>" +
    "</div>" +
    '<div class="results-grid">' +
    '<div class="panel-card">' +
    '<h2 class="panel-title">' + escapeHtml(t.ui.recommendationsTitle) + "</h2>" +
    '<p class="panel-subtitle">' + escapeHtml(t.ui.recommendationsSubtitle) + "</p>" +
    '<ol class="tips-list">' + tipsHtml + "</ol>" +
    "</div>" +
    '<div class="panel-card">' +
    '<h2 class="panel-title">' + escapeHtml(t.ui.helplinesTitle) + "</h2>" +
    '<p class="panel-subtitle">' + escapeHtml(t.ui.helplinesSubtitle) + "</p>" +
    '<div class="helpline-list">' + renderHelplineItems(t.helplines) + "</div>" +
    '<p class="modal-note">' + escapeHtml(t.ui.helplineEmergency) + "</p>" +
    "</div>" +
    "</div>" +
    '<section class="review-section">' +
    '<div class="review-head">' +
    '<h2 class="section-heading">' + escapeHtml(t.ui.reviewTitle) + "</h2>" +
    '<div class="filter-tabs" role="group" aria-label="' + escapeHtml(t.ui.reviewTitle) + '">' +
    '<button type="button" class="filter-tab tabular" data-filter="all" aria-pressed="' + (appState.reviewFilter === "all" ? "true" : "false") + '">' +
    escapeHtml(formatText(t.ui.filterAll, { count: total })) +
    "</button>" +
    '<button type="button" class="filter-tab tabular" data-filter="correct" aria-pressed="' + (appState.reviewFilter === "correct" ? "true" : "false") + '">' +
    escapeHtml(formatText(t.ui.filterCorrect, { count: correctCount })) +
    "</button>" +
    '<button type="button" class="filter-tab tabular" data-filter="wrong" aria-pressed="' + (appState.reviewFilter === "wrong" ? "true" : "false") + '">' +
    escapeHtml(formatText(t.ui.filterWrong, { count: wrongCount })) +
    "</button>" +
    "</div>" +
    "</div>" +
    '<div class="review-list">' + reviewCardsHtml + "</div>" +
    "</section>" +
    "</section>";

  document.getElementById("retryBtn").addEventListener("click", function () {
    startRole(appState.role);
  });

  document.getElementById("changeRoleBtn").addEventListener("click", goHome);

  const shuffleResults = document.getElementById("shuffleToggleResults");
  if (shuffleResults) {
    shuffleResults.addEventListener("change", function (e) {
      appState.shuffleOptions = e.target.checked;
    });
  }

  appRoot.querySelectorAll(".filter-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      appState.reviewFilter = tab.dataset.filter;
      render(false);
      appRoot.querySelector('.filter-tab[aria-pressed="true"]').focus();
    });
  });
}

function render(animate) {
  const shouldAnimate = animate !== false;
  updateChrome();
  if (appState.view === "quiz" && appState.role) {
    renderQuiz(shouldAnimate);
  } else if (appState.view === "results" && appState.role) {
    renderResults(shouldAnimate);
  } else {
    renderHome(shouldAnimate);
  }
}

function openHelpModal() {
  helpModal.showModal();
  closeHelpBtn.focus();
}

function closeHelpModal() {
  helpModal.close();
}

/* Global event bindings */
brandBtn.addEventListener("click", goHome);
openHelpBtn.addEventListener("click", openHelpModal);
closeHelpBtn.addEventListener("click", closeHelpModal);

helpModal.addEventListener("click", function (e) {
  if (e.target !== helpModal) return;
  const bounds = helpModal.getBoundingClientRect();
  if (e.clientX < bounds.left || e.clientX > bounds.right ||
      e.clientY < bounds.top || e.clientY > bounds.bottom) {
    closeHelpModal();
  }
});

langSwitcher.querySelectorAll(".lang-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const nextLang = btn.dataset.lang;
    if (translations[nextLang] && nextLang !== appState.lang) {
      appState.lang = nextLang;
      render(false);
    }
  });
});

appRoot.addEventListener("keydown", function (e) {
  if (e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;

  if (appState.view === "quiz" && appState.role) {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    const answered = appState.answers[appState.currentIndex] !== null;
    if (!answered && ["1", "2", "3", "4"].includes(e.key)) {
      const pos = Number(e.key) - 1;
      const order = appState.optionOrders[appState.currentIndex] || [0, 1, 2, 3];
      if (order[pos] !== undefined) {
        selectAnswer(order[pos]);
      }
    } else if (answered && e.key === "Enter" && tag !== "BUTTON") {
      goNext();
    }
  }
});

/* Initial render */
document.querySelector(".quiz-interface").hidden = false;
render(true);
