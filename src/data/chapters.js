// The question library is deliberately independent from user accounts and answers.
// Every author uses the same Hungarian prompts; answers are stored in their own book.
export const chapters = [
  {
    id: "gyermekkorom", number: "01", title: "Gyermekkorom",
    intro: "Mindannyian valahonnan indulunk. Egy házból, egy családból, egy világból, amely akkor még az egész világot jelentette számunkra.",
    questions: [
      ["Hol és mikor születtél?", "Mesélj arról a helyről, ahol a történeted elkezdődött. Mit tudsz a születésed körülményeiről?"],
      ["Milyen házban vagy lakásban nőttél fel?", "Milyen volt a környék, a kert, a szobák? Milyen apró részletekre emlékszel a legélénkebben?"],
      ["Milyen volt egy átlagos napod gyerekként?", "Hogyan teltek a reggeleid, a délutánjaid és az estéid? Milyen hangok és illatok jutnak eszedbe?"],
      ["Milyen játékokkal játszottál?", "Volt kedvenc játékod, helyed vagy elfoglaltságod? Kikkel játszottál a legtöbbet?"],
      ["Ki volt a legjobb barátod gyermekkorodban?", "Hogyan ismerkedtetek meg, és milyen közös kalandokra emlékszel?"],
      ["Milyen voltál gyerekként?", "Inkább csendes, kíváncsi, eleven, álmodozó vagy csintalan voltál? Mit mondtak rólad mások?"],
      ["Mi volt a legnagyobb csínytevésed?", "Mesélj egy olyan esetről, amin ma már talán mindenki nevet."],
      ["Mitől féltél, és mi adott biztonságot?", "Volt valami, amitől különösen tartottál, vagy valaki, aki mellett mindig biztonságban érezted magad?"],
      ["Melyik gyermekkori ünnepedre emlékszel legszívesebben?", "Hogyan ünnepeltetek? Milyen ételek, szokások és emberek kapcsolódnak hozzá?"],
      ["Milyen illat vagy hang repít vissza azonnal a gyermekkorodba?", "Írd le, mi jut eszedbe róla, és milyen emléket idéz fel."],
      ["Volt olyan hely, ahová mindig visszavágytál?", "Mesélj egy udvarról, utcáról, nyaralóról vagy más helyről, amely különösen fontos volt neked."],
      ["Mi az az egy gyermekkori emlék, amelyet soha nem szeretnél elfelejteni?", "Nem kell nagy eseménynek lennie. Néha a legegyszerűbb pillanatok maradnak velünk a legtovább."]
    ]
  },
  {
    id: "csaladom", number: "02", title: "Családom és gyökereim",
    intro: "A történetünk nem velünk kezdődik. Előttünk is éltek emberek, akiknek a döntései, szokásai és történetei valahogyan bennünk folytatódnak.",
    questions: [
      ["Mit tudsz a szüleid életéről és gyermekkoráról?", "Milyen történeteket meséltek neked a saját múltjukról?"],
      ["Milyen ember volt az édesanyád?", "Milyen tulajdonságait, szokásait vagy mondatait őrzöd magadban?"],
      ["Milyen ember volt az édesapád?", "Mi az, amit tőle tanultál, akár szándékosan, akár észrevétlenül?"],
      ["Milyen emlékeid vannak a nagyszüleidről?", "Mire emlékszel a hangjukból, a mozdulataikból, az otthonukból vagy a történeteikből?"],
      ["Milyen családi történeteket adtak tovább generációról generációra?", "Van olyan történet, amelyet mindig újra elmeséltek a családi összejöveteleken?"],
      ["Milyen hagyományokat őrzött a családotok?", "Ünnepek, ételek, szokások vagy apró rituálék, amelyek hozzátartoztak az életetekhez."],
      ["Milyen családi tárgyat vagy emléket őriztél meg?", "Miért fontos számodra, és milyen történet kapcsolódik hozzá?"],
      ["Mit tudsz a családod származásáról?", "Milyen településekhez, tájakhoz vagy országokhoz kötődnek a családi gyökereid?"],
      ["Volt olyan rokon, aki különösen nagy hatással volt rád?", "Mit tanultál tőle, és miért maradt emlékezetes?"],
      ["Milyen történetet szeretnél, hogy a család következő generációja is ismerjen?", "Írd le úgy, hogy azok is megértsék, akik már nem találkozhattak az érintettekkel."]
    ]
  },
  {
    id: "iskolas-evek", number: "03", title: "Iskolás éveim",
    intro: "Az iskola nemcsak tudást adott: barátságok, első sikerek, kudarcok és meghatározó találkozások helyszíne is volt.",
    questions: [
      ["Milyen volt az első napod az iskolában?", "Mire emlékszel az épületből, a tanítódból vagy az érzéseidből?"],
      ["Melyik tantárgyat szeretted a legjobban, és melyiket a legkevésbé?", "Miért alakult így? Változott később a véleményed?"],
      ["Volt olyan tanárod, aki különösen nagy hatással volt rád?", "Mit tanított neked az iskolai anyagon túl?"],
      ["Milyen diák voltál?", "Szorgalmas, álmodozó, izgága, jó megfigyelő vagy inkább lázadó?"],
      ["Kik voltak a legfontosabb barátaid az iskolában?", "Mi kötött össze benneteket, és tartottátok-e később a kapcsolatot?"],
      ["Milyen emlékeid vannak az iskolai kirándulásokról és ünnepségekről?", "Mesélj egy különösen emlékezetes alkalomról."],
      ["Mi volt az első nagy sikerélményed az iskolában?", "Hogyan élted meg, és kivel osztottad meg az örömödet?"],
      ["Volt olyan kudarc vagy nehézség, amelyből sokat tanultál?", "Ma mit mondanál az akkori önmagadnak?"]
    ]
  },
  {
    id: "fiatalsagom", number: "04", title: "Fiatalságom",
    intro: "Az első nagy szabadság, a barátságok, a kalandok és azok az évek, amikor lassan kialakult, kik is szeretnénk lenni.",
    questions: [
      ["Mire vágytál leginkább fiatalkorodban?", "Milyen jövőt képzeltél el magadnak?"],
      ["Hogyan töltöttétek a szabadidőtöket a barátaiddal?", "Milyen helyekre jártatok, miről beszélgettetek, mivel ütöttétek el az időt?"],
      ["Milyen zenéket hallgattál?", "Volt kedvenc zenekarod, énekesed vagy dalod, amely egy egész korszakot jelentett?"],
      ["Milyen ruhákat, frizurát vagy stílust szerettél?", "Van olyan régi fényképed, amelyen ma már mosolyogsz?"],
      ["Mi volt az első igazán önálló döntésed?", "Hogyan élted meg, hogy a saját utadat kezded járni?"],
      ["Emlékszel az első nagy utazásodra vagy kalandodra?", "Hová mentél, kikkel voltál, és mi maradt meg belőle?"],
      ["Milyen volt az akkori világ a maihoz képest?", "Miben volt más a mindennapi élet, a kommunikáció vagy a szórakozás?"],
      ["Volt olyan álmod, amelyet később elengedtél?", "Miért változott meg az utad, és hogyan tekintesz erre ma?"],
      ["Mi volt a legmerészebb dolog, amit fiatalon tettél?", "Mit gondolsz róla most, visszatekintve?"],
      ["Melyik fiatalkori pillanatot élnéd át újra?", "Írd le, miért éppen azt választanád."]
    ]
  },
  {
    id: "szerelem", number: "05", title: "Szerelem és párkapcsolatok",
    intro: "Az emberi kapcsolataink formálnak bennünket. Vannak találkozások, amelyek után semmi sem marad egészen ugyanolyan.",
    questions: [
      ["Emlékszel az első szerelmedre?", "Milyen volt, hogyan találkoztatok, és mit éreztél akkor?"],
      ["Hogyan ismerkedtél meg azzal, akivel az életedet megosztottad?", "Meséld el a találkozás történetét a saját szemszögedből."],
      ["Mi volt az első benyomásod róla?", "Mi lepett meg benne, és mikor érezted, hogy fontos emberré válik?"],
      ["Milyen volt a kapcsolatotok kezdetén?", "Hová jártatok, miről beszélgettetek, milyen közös élményeitek voltak?"],
      ["Milyen volt az esküvőtök vagy az elköteleződésetek napja?", "Milyen részletekre emlékszel a legszívesebben?"],
      ["Mi segített benneteket át a nehezebb időszakokon?", "Milyen közös erőforrásokat fedeztetek fel egymásban?"],
      ["Mit tanultál a szeretetről és a párkapcsolatokról az évek során?", "Változott-e az, ahogyan a szeretetet kifejezed vagy felismered?"],
      ["Melyik közös emléketeket őrzöd különösen?", "Lehet egy utazás, egy hétköznapi este vagy egy apró gesztus."],
      ["Milyen tulajdonságot becsülsz leginkább a társadban?", "Mit szeretnél, ha ő is tudna arról, mennyit jelent neked?"],
      ["Mit üzennél a fiatalabb önmagadnak a szerelemről?", "Milyen tanácsot adnál a tapasztalataid alapján?"]
    ]
  },
  {
    id: "munka", number: "06", title: "Munka és hivatás",
    intro: "A munkánk sokszor meghatározza a napjainkat, de a történet mögötte legalább annyira szól emberekről, döntésekről és álmokról.",
    questions: [
      ["Mi volt az első munkád?", "Hogyan szerezted, milyen volt az első munkanapod, és mit kerestél vele?"],
      ["Milyen pályáról álmodoztál fiatalon?", "Megvalósult az elképzelésed, vagy másfelé vitt az élet?"],
      ["Melyik munkahelyedre emlékszel a legszívesebben?", "Miért volt különleges az a hely vagy közösség?"],
      ["Volt olyan kollégád vagy vezetőd, akitől sokat tanultál?", "Mit vittél magaddal abból az együttműködésből?"],
      ["Melyik szakmai eredményedre vagy a legbüszkébb?", "Mi kellett ahhoz, hogy elérd?"],
      ["Milyen nehéz döntést kellett meghoznod a munkáddal kapcsolatban?", "Hogyan jutottál el a döntésig?"],
      ["Hogyan változott a munkavégzés az életed során?", "Milyen technikai, társadalmi vagy kulturális változásokat éltél meg?"],
      ["Mit tanított neked a munka az emberekről?", "Milyen tapasztalat formálta leginkább a hozzáállásodat?"],
      ["Volt olyan hivatás vagy tevékenység, amelyet szívesen kipróbáltál volna?", "Mi tartott vissza, vagy miért nem alakult úgy?"],
      ["Mit jelent számodra ma a jól végzett munka?", "Másképp gondolkodsz erről, mint pályád elején?"]
    ]
  },
  {
    id: "fordulopontok", number: "07", title: "Fordulópontok az életemben",
    intro: "Vannak pillanatok, amelyek kettéválasztják az életünket: ami előtte volt, és ami utána következett.",
    questions: [
      ["Melyik döntésed változtatta meg leginkább az életedet?", "Mi vezetett hozzá, és mi történt utána?"],
      ["Volt olyan költözés vagy helyváltoztatás, amely új fejezetet nyitott?", "Mit hagytál magad mögött, és mit találtál az új helyen?"],
      ["Mikor kellett a legbátrabbnak lenned?", "Mi adott erőt ahhoz, hogy továbblépj?"],
      ["Melyik váratlan fordulat ért a legnagyobb meglepetésként?", "Hogyan alkalmazkodtál hozzá?"],
      ["Volt olyan lehetőség, amelyet majdnem elszalasztottál?", "Miért volt fontos, és hogyan alakult végül?"],
      ["Melyik találkozás változtatott meg valamit benned?", "Mit hozott az életedbe az illető?"],
      ["Mikor kellett újrakezdened valamit?", "Mi segített abban, hogy ismét felépítsd?"],
      ["Melyik döntésedet hoznád meg ma is ugyanúgy?", "Miért vagy biztos benne?"],
      ["Van olyan döntés, amelyet ma már másképp hoznál meg?", "Mit tanultál belőle, és hogyan békéltél meg vele?"],
      ["Ha egyetlen fordulópontot kellene kiemelned, melyik lenne az?", "Meséld el, miért ez az esemény jelenti számodra a legtöbbet."]
    ]
  },
  {
    id: "csaladalapitas", number: "08", title: "Saját családot alapítottam",
    intro: "Egy új család születése új szerepeket, felelősséget, örömöket és rengeteg olyan pillanatot hoz, amelyek csak később nyerik el teljes jelentésüket.",
    questions: [
      ["Milyen érzés volt először szülővé válni?", "Mire emlékszel abból az időszakból, és mi lepett meg leginkább?"],
      ["Milyen volt az első otthonotok?", "Hogyan rendeztétek be, mi volt benne különleges?"],
      ["Milyen családi szokásokat alakítottatok ki?", "Volt olyan hagyomány, amelyet tudatosan szerettél volna továbbadni?"],
      ["Melyik családi utazás vagy közös program maradt emlékezetes?", "Miért pont az?"],
      ["Milyen volt a mindennapi élet, amikor a gyerekek kicsik voltak?", "Mesélj egy átlagos, mégis kedves napról."],
      ["Mire emlékszel a gyermekeid első éveiből?", "Milyen apró szokásaik, mondataik vagy felfedezéseik maradtak meg?"],
      ["Mi volt a szülői lét legnagyobb kihívása számodra?", "Hogyan próbáltál megbirkózni vele?"],
      ["Mi okozta a legnagyobb örömöt a családi életben?", "Melyik pillanat jut eszedbe először?"],
      ["Mit szerettél volna másképp csinálni szülőként?", "Van olyan tapasztalat, amelyből sokat tanultál?"],
      ["Milyen családi történetet mesélnél el szívesen újra és újra?", "Miért érdemes ezt a történetet megőrizni?"],
      ["Milyen volt látni, ahogy a gyermekeid felnőnek?", "Melyik változásuk lepett meg vagy töltött el büszkeséggel?"],
      ["Mit jelent számodra ma a család?", "Hogyan változott ennek a szónak a jelentése az évek során?"]
    ]
  },
  {
    id: "nehezsegek", number: "09", title: "Az élet nehézségei",
    intro: "Nem minden történet könnyű. A nehéz időszakok is részei annak, akik lettünk – és sokszor éppen ezekből születnek a legfontosabb felismerések.",
    questions: [
      ["Melyik időszak volt életed egyik legnehezebb szakasza?", "Csak annyit ossz meg belőle, amennyit szeretnél. Mi segített átvészelni?"],
      ["Ki állt melletted, amikor szükséged volt rá?", "Milyen segítséget vagy gesztust nem felejtesz el?"],
      ["Hogyan szoktál megküzdeni a bizonytalansággal?", "Mi segít visszanyerni a nyugalmadat?"],
      ["Volt olyan veszteség, amely mélyen megváltoztatott?", "Mit tanultál az elmúlásról, az emlékezésről vagy a továbblépésről?"],
      ["Mikor érezted úgy, hogy elfogyott az erőd?", "Mi segített mégis továbbmenni?"],
      ["Milyen tévedésből vagy hibából tanultál a legtöbbet?", "Hogyan változtatott meg az a tapasztalat?"],
      ["Volt olyan dolog, amit sokáig nehéz volt kimondanod?", "Miért volt nehéz, és hogyan változott azóta a helyzet?"],
      ["Mit jelent számodra a megbocsátás?", "Volt olyan helyzet, amikor különösen fontos lett?"],
      ["Milyen erőt fedeztél fel magadban egy nehéz időszak után?", "Mire vagy büszke, ha visszatekintesz?"],
      ["Mit szeretnél, hogyan beszéljen a család a nehézségekről?", "Milyen nyitottságot vagy megértést tartasz fontosnak?"]
    ]
  },
  {
    id: "vilag", number: "10", title: "A világ, amelyben éltem",
    intro: "Egy ember élete mindig egy nagyobb történet része. A világ változik körülöttünk, és mi is tanúi vagyunk olyan eseményeknek, amelyeket érdemes megőrizni.",
    questions: [
      ["Melyik történelmi vagy társadalmi eseményre emlékszel a legélénkebben?", "Hol voltál, amikor értesültél róla, és hogyan hatott rád?"],
      ["Milyen volt a mindennapi élet, amikor fiatal voltál?", "Mi volt drágább, olcsóbb, egyszerűbb vagy nehezebb, mint ma?"],
      ["Hogyan változott a technológia az életed során?", "Melyik újítás könnyítette meg leginkább az életedet?"],
      ["Milyen volt a közlekedés és az utazás régen?", "Mesélj egy emlékezetes útról vagy utazási élményről."],
      ["Milyen híres emberek vagy közéleti szereplők hagytak benned nyomot?", "Miért figyeltél rájuk?"],
      ["Milyen változást láttál a lakóhelyeden vagy az országodban?", "Mi az, ami eltűnt, és mi az, ami jobb lett?"],
      ["Milyen volt régen az ünnepek és a közösségi élet hangulata?", "Miben különbözött a maitól?"],
      ["Mit gondolsz, mi az, amit a mai fiataloknak érdemes tudniuk arról a korról, amelyben te felnőttél?", "Milyen félreértést vagy fontos részletet szeretnél helyretenni?"]
    ]
  },
  {
    id: "oromok", number: "11", title: "Örömök és kedvenc dolgok",
    intro: "Az életet nemcsak a nagy események alkotják. Sokszor az apró örömök, az ízek, a dallamok és a megszokott helyek adják a legtöbbet.",
    questions: [
      ["Melyik étel íze idézi fel leginkább az otthon érzését?", "Ki készítette, és van-e hozzá különleges történeted?"],
      ["Melyik zene vagy dal tesz mindig jókedvűvé?", "Milyen emlék kapcsolódik hozzá?"],
      ["Van kedvenc helyed, ahová bármikor szívesen visszatérnél?", "Miért érzed ott jól magad?"],
      ["Milyen évszakot vagy napszakot szeretsz a legjobban?", "Miért áll közel hozzád?"],
      ["Milyen könyv, film vagy történet hatott rád különösen?", "Mit adott neked?"],
      ["Milyen apró hétköznapi szokás tesz boldoggá?", "Miért fontos, hogy legyen helye a napjaidban?"],
      ["Melyik utazásod volt a legszebb?", "Mit láttál, kivel voltál, és miért maradt meg benned?"],
      ["Mi az, amin szinte mindig nevetni tudsz?", "Van kedvenc családi vagy baráti történeted, amely újra és újra megnevettet?"]
    ]
  },
  {
    id: "elmeseltek", number: "12", title: "El nem mesélt történetek",
    intro: "Minden emberben vannak történetek, amelyek valahogy mindig vártak a megfelelő pillanatra. Itt nincs rossz téma és nincs kötelező válasz.",
    questions: [
      ["Melyik történetedet nem mesélted még el a családnak?", "Miért maradt eddig elmeséletlen?"],
      ["Volt olyan kalandod, amelyről csak kevesen tudnak?", "Meséld el a saját szemszögedből."],
      ["Mikor nevettél életedben a legnagyobbat?", "Mi történt, és kik voltak veled?"],
      ["Volt olyan véletlen találkozás, amelynek később nagy jelentősége lett?", "Hogyan alakult a történet?"],
      ["Milyen titkos vágyad vagy álmod volt valaha?", "Megvalósult, megváltozott, vagy ma is őrzöd?"],
      ["Van olyan döntés vagy élmény, amelyet mások talán nem értenének meg?", "Ha szeretnéd, meséld el, mit jelentett neked."],
      ["Milyen történetet hallottál valakitől, amely mélyen megmaradt benned?", "Ki mesélte, és miért volt fontos?"],
      ["Milyen különös vagy hihetetlen dolog történt veled?", "Mi az a részlet, amely miatt ma is emlékszel rá?"],
      ["Van valaki, akinek szeretnél még valamit elmondani?", "Mit mondanál neki, ha most itt ülne veled?"],
      ["Mi az, amit mindig is szerettél volna megosztani, de sosem találtad hozzá a megfelelő alkalmat?", "Itt most megadhatod magadnak ezt az alkalmat."]
    ]
  },
  {
    id: "tovabbadni", number: "13", title: "Amit szeretnék továbbadni",
    intro: "A tapasztalataink akkor is velünk maradnak, amikor a körülmények megváltoznak. Talán a legértékesebb örökségünk az, amit másoknak továbbadunk.",
    questions: [
      ["Mi az a legfontosabb dolog, amit az életről megtanultál?", "Melyik tapasztalat tanított erre?"],
      ["Milyen értékekhez ragaszkodsz minden körülmények között?", "Hogyan próbáltad ezeket megélni a mindennapokban?"],
      ["Milyen tanácsot adnál a fiatalabb generációnak?", "Mit szeretnél, ha hamarabb tudtál volna?"],
      ["Mit jelent számodra a tisztesség és a becsület?", "Volt olyan helyzet, amikor különösen fontos volt ezekhez ragaszkodnod?"],
      ["Mire vagy a legbüszkébb az életedben?", "Nem feltétlenül eredményre: lehet egy kapcsolat, döntés vagy apró tett is."],
      ["Mit jelent számodra a boldogság?", "Változott-e a válaszod az évek során?"],
      ["Mit szeretnél, hogyan emlékezzenek rád az emberek?", "Milyen emberként szeretnél megmaradni mások emlékezetében?"],
      ["Milyen hibát vagy tévedést szeretnél, ha másoknak már nem kellene elkövetniük?", "Mit tanultál belőle?"],
      ["Mi az, amit a családodnak mindenképpen tovább szeretnél adni?", "Lehet szokás, érték, történet vagy egyszerűen egy gondolat."],
      ["Ha egyetlen mondatban kellene összefoglalnod az életed tanulságát, mi lenne az?", "Írd le úgy, ahogy most érzed."]
    ]
  },
  {
    id: "levelek", number: "14", title: "Levelek a jövőnek",
    intro: "Ezek az oldalak olyan üzeneteknek adnak helyet, amelyeket talán most a legkönnyebb leírni. Nem kell tudnod, mikor és ki fogja őket olvasni.",
    questions: [
      ["Mit szeretnél elmondani a családodnak, amit talán ritkán mondasz ki?", "Írj szabadon, mintha mindannyian egy asztalnál ülnétek."],
      ["Milyen útravalót adnál a gyermekeidnek vagy a hozzád közel állóknak?", "Mi az, amit szeretnél, hogy magukkal vigyenek az életükbe?"],
      ["Mit üzennél a leendő unokáidnak vagy a következő generációnak?", "Mit szeretnél, hogy tudjanak arról a világról, amelyben te éltél?"],
      ["Mit mondanál a húszéves önmagadnak?", "Mire figyelmeztetnéd, és miben bátorítanád?"],
      ["Van olyan bocsánatkérés vagy köszönet, amelyet szeretnél leírni?", "Csak azt oszd meg, amit jó érzéssel tudsz papírra vetni."],
      ["Milyen kívánságod van azok számára, akiket szeretsz?", "Mit remélsz a jövőjükre nézve?"],
      ["Milyen emléket szeretnél, hogy őrizzenek rólad?", "Mi az, amit jó lenne, ha egyszer majd felidéznének?"],
      ["Ha ez lenne az utolsó oldal, milyen gondolattal zárnád a könyvedet?", "Írj bármit, ami most a legfontosabbnak tűnik."]
    ]
  }
];

export const totalQuestions = chapters.reduce((sum, chapter) => sum + chapter.questions.length, 0);