// Ordbank med svenska ord inspirerade av Högskoleprovets ordförståelsedel
// Varje ord har: word (ordet), meaning (betydelse), options (alternativ inkl. rätt svar), difficulty (1-3)

export const wordBank = [
  // LÄTT (difficulty: 1)
  {
    word: "frekvent",
    meaning: "ofta förekommande",
    correctAnswer: "ofta förekommande",
    options: ["ofta förekommande", "sällsynt", "oregelbunden", "sporadisk"],
    difficulty: 1,
    example: "Hon gjorde frekventa besök hos sin mormor."
  },
  {
    word: "negligera",
    meaning: "försumma, nonchalera",
    correctAnswer: "försumma",
    options: ["försumma", "betona", "uppmärksamma", "framhäva"],
    difficulty: 1,
    example: "Man bör inte negligera vikten av motion."
  },
  {
    word: "adekvat",
    meaning: "lämplig, tillräcklig",
    correctAnswer: "lämplig",
    options: ["lämplig", "överdrivet", "bristfällig", "extrem"],
    difficulty: 1,
    example: "Svaret var adekvat för situationen."
  },
  {
    word: "konstatera",
    meaning: "fastslå, fastställa",
    correctAnswer: "fastslå",
    options: ["fastslå", "gissa", "förneka", "ifrågasätta"],
    difficulty: 1,
    example: "Läkaren kunde konstatera att han var frisk."
  },
  {
    word: "distinkt",
    meaning: "tydlig, klar",
    correctAnswer: "tydlig",
    options: ["tydlig", "suddig", "otydlig", "diffus"],
    difficulty: 1,
    example: "Hon talade med distinkt röst."
  },
  {
    word: "trivial",
    meaning: "vardaglig, obetydlig",
    correctAnswer: "obetydlig",
    options: ["obetydlig", "viktig", "komplex", "betydelsefull"],
    difficulty: 1,
    example: "Det var en trivial fråga som inte krävde djupare analys."
  },
  {
    word: "evident",
    meaning: "uppenbar, självklar",
    correctAnswer: "uppenbar",
    options: ["uppenbar", "dold", "osäker", "tveksam"],
    difficulty: 1,
    example: "Det var evident att hon hade rätt."
  },
  {
    word: "paradox",
    meaning: "skenbar motsägelse",
    correctAnswer: "skenbar motsägelse",
    options: ["skenbar motsägelse", "logisk slutsats", "enkel förklaring", "matematiskt problem"],
    difficulty: 1,
    example: "Det är en paradox att man måste spendera pengar för att spara pengar."
  },
  {
    word: "kompensera",
    meaning: "uppväga, ersätta",
    correctAnswer: "uppväga",
    options: ["uppväga", "förstärka", "ignorera", "försämra"],
    difficulty: 1,
    example: "Han försökte kompensera för sin brist på erfarenhet."
  },
  {
    word: "konsekvent",
    meaning: "följdriktig, genomgående",
    correctAnswer: "följdriktig",
    options: ["följdriktig", "motsägelsefull", "slumpmässig", "oförutsägbar"],
    difficulty: 1,
    example: "Hon var konsekvent i sitt handlande."
  },
  {
    word: "temporär",
    meaning: "tillfällig",
    correctAnswer: "tillfällig",
    options: ["tillfällig", "permanent", "evig", "bestående"],
    difficulty: 1,
    example: "Lösningen var endast temporär."
  },
  {
    word: "simulera",
    meaning: "låtsas, efterlikna",
    correctAnswer: "efterlikna",
    options: ["efterlikna", "avslöja", "dölja", "förändra"],
    difficulty: 1,
    example: "Programmet kan simulera verkliga förhållanden."
  },
  {
    word: "spontan",
    meaning: "oplanerad, impulsiv",
    correctAnswer: "oplanerad",
    options: ["oplanerad", "välplanerad", "noggrant förberedd", "strukturerad"],
    difficulty: 1,
    example: "Det var ett spontant beslut."
  },
  {
    word: "konkret",
    meaning: "påtaglig, verklig",
    correctAnswer: "påtaglig",
    options: ["påtaglig", "abstrakt", "teoretisk", "tänkt"],
    difficulty: 1,
    example: "Ge mig ett konkret exempel."
  },
  {
    word: "identisk",
    meaning: "exakt likadan",
    correctAnswer: "exakt likadan",
    options: ["exakt likadan", "helt olik", "något annorlunda", "motsatt"],
    difficulty: 1,
    example: "Tvillingarna såg identiska ut."
  },

  // MEDEL (difficulty: 2)
  {
    word: "perifer",
    meaning: "som ligger i utkanten",
    correctAnswer: "som ligger i utkanten",
    options: ["som ligger i utkanten", "central", "kärnfull", "huvudsaklig"],
    difficulty: 2,
    example: "Det var en perifer fråga som inte hörde till huvudämnet."
  },
  {
    word: "rekapitulera",
    meaning: "sammanfatta, upprepa huvudpunkterna",
    correctAnswer: "sammanfatta",
    options: ["sammanfatta", "inleda", "avsluta", "fördjupa"],
    difficulty: 2,
    example: "Låt mig rekapitulera vad vi har diskuterat."
  },
  {
    word: "prosaisk",
    meaning: "vardaglig, fantasilös",
    correctAnswer: "vardaglig",
    options: ["vardaglig", "poetisk", "fantasifull", "drömsk"],
    difficulty: 2,
    example: "Hans förklaring var alltför prosaisk."
  },
  {
    word: "dikotomi",
    meaning: "tudelning, uppdelning i två",
    correctAnswer: "tudelning",
    options: ["tudelning", "enhet", "sammanslagning", "mångfald"],
    difficulty: 2,
    example: "Det finns en falsk dikotomi mellan arbete och fritid."
  },
  {
    word: "emfatisk",
    meaning: "eftertrycklig, med betoning",
    correctAnswer: "eftertrycklig",
    options: ["eftertrycklig", "tveksam", "svag", "obeslutsam"],
    difficulty: 2,
    example: "Han var emfatisk i sitt uttalande."
  },
  {
    word: "eklektisk",
    meaning: "som blandar olika stilar",
    correctAnswer: "som blandar olika stilar",
    options: ["som blandar olika stilar", "enhetlig", "traditionell", "strikt avgränsad"],
    difficulty: 2,
    example: "Hennes musiksmak var eklektisk."
  },
  {
    word: "ambivalent",
    meaning: "kluven, motsägelsefull i känslor",
    correctAnswer: "kluven",
    options: ["kluven", "bestämd", "säker", "övertygad"],
    difficulty: 2,
    example: "Han kände sig ambivalent inför erbjudandet."
  },
  {
    word: "elaborera",
    meaning: "utveckla, utarbeta i detalj",
    correctAnswer: "utveckla i detalj",
    options: ["utveckla i detalj", "förkorta", "förenkla", "sammanfatta"],
    difficulty: 2,
    example: "Kan du elaborera din poäng?"
  },
  {
    word: "latent",
    meaning: "dold, vilande",
    correctAnswer: "dold",
    options: ["dold", "uppenbar", "aktiv", "synlig"],
    difficulty: 2,
    example: "Det fanns en latent konflikt i gruppen."
  },
  {
    word: "insinuera",
    meaning: "antyda på ett listigt sätt",
    correctAnswer: "antyda listigt",
    options: ["antyda listigt", "säga rakt ut", "förneka", "bekräfta"],
    difficulty: 2,
    example: "Vad försöker du insinuera?"
  },
  {
    word: "redundant",
    meaning: "överflödig, onödigt upprepande",
    correctAnswer: "överflödig",
    options: ["överflödig", "nödvändig", "avgörande", "viktig"],
    difficulty: 2,
    example: "Den informationen var redundant."
  },
  {
    word: "manifestera",
    meaning: "visa öppet, ge uttryck för",
    correctAnswer: "visa öppet",
    options: ["visa öppet", "dölja", "undertrycka", "hemlighålla"],
    difficulty: 2,
    example: "Sjukdomen manifesterade sig genom trötthet."
  },
  {
    word: "stringent",
    meaning: "strikt, rigorös",
    correctAnswer: "strikt",
    options: ["strikt", "slapp", "flexibel", "tolerant"],
    difficulty: 2,
    example: "Argumentationen var stringent."
  },
  {
    word: "subtil",
    meaning: "svårfångad, fin",
    correctAnswer: "svårfångad",
    options: ["svårfångad", "grov", "uppenbar", "tydlig"],
    difficulty: 2,
    example: "Det var en subtil skillnad."
  },
  {
    word: "dogmatisk",
    meaning: "strikt läromässig, orubblig",
    correctAnswer: "orubblig i åsikter",
    options: ["orubblig i åsikter", "öppensinnad", "flexibel", "kompromissvillig"],
    difficulty: 2,
    example: "Han hade en dogmatisk inställning till frågan."
  },
  {
    word: "pragmatisk",
    meaning: "praktiskt inriktad",
    correctAnswer: "praktiskt inriktad",
    options: ["praktiskt inriktad", "teoretisk", "idealistisk", "verklighetsfrämmande"],
    difficulty: 2,
    example: "Hon hade en pragmatisk syn på problemet."
  },
  {
    word: "epitom",
    meaning: "förkroppsligande, typiskt exempel",
    correctAnswer: "typiskt exempel",
    options: ["typiskt exempel", "undantag", "avvikelse", "motsats"],
    difficulty: 2,
    example: "Han var epitomet av en gentleman."
  },
  {
    word: "prevalent",
    meaning: "förhärskande, utbredd",
    correctAnswer: "utbredd",
    options: ["utbredd", "sällsynt", "ovanlig", "exklusiv"],
    difficulty: 2,
    example: "Åsikten var prevalent bland ungdomar."
  },
  {
    word: "kongruent",
    meaning: "överensstämmande",
    correctAnswer: "överensstämmande",
    options: ["överensstämmande", "motstridiga", "oförenlig", "avvikande"],
    difficulty: 2,
    example: "Hans ord var kongruenta med hans handlingar."
  },
  {
    word: "proliferation",
    meaning: "snabb spridning, tillväxt",
    correctAnswer: "snabb spridning",
    options: ["snabb spridning", "minskning", "stagnation", "tillbakagång"],
    difficulty: 2,
    example: "Proliferationen av sociala medier har förändrat samhället."
  },

  // SVÅR (difficulty: 3)
  {
    word: "apodiktisk",
    meaning: "ovedersäglig, absolut bindande",
    correctAnswer: "ovedersäglig",
    options: ["ovedersäglig", "osäker", "tveksam", "diskutabel"],
    difficulty: 3,
    example: "Han framförde sina påståenden med apodiktisk säkerhet."
  },
  {
    word: "sublimera",
    meaning: "förädla, omvandla till något högre",
    correctAnswer: "förädla",
    options: ["förädla", "försämra", "förnedra", "degradera"],
    difficulty: 3,
    example: "Konsten kan sublimera mänskligt lidande."
  },
  {
    word: "obskyr",
    meaning: "dunkel, svårförståelig",
    correctAnswer: "dunkel",
    options: ["dunkel", "tydlig", "klar", "transparent"],
    difficulty: 3,
    example: "Texten var fylld av obskyra referenser."
  },
  {
    word: "deskriptiv",
    meaning: "beskrivande",
    correctAnswer: "beskrivande",
    options: ["beskrivande", "föreskrivande", "värderande", "dömande"],
    difficulty: 3,
    example: "Rapporten var rent deskriptiv."
  },
  {
    word: "allegorisk",
    meaning: "bildlig, symbolisk",
    correctAnswer: "bildlig",
    options: ["bildlig", "bokstavlig", "direkt", "konkret"],
    difficulty: 3,
    example: "Berättelsen har en allegorisk betydelse."
  },
  {
    word: "panegyrisk",
    meaning: "överdrivet lovprisande",
    correctAnswer: "överdrivet lovprisande",
    options: ["överdrivet lovprisande", "kritisk", "negativ", "avvisande"],
    difficulty: 3,
    example: "Talet var närmast panegyriskt."
  },
  {
    word: "didaktisk",
    meaning: "undervisande, lärorik",
    correctAnswer: "undervisande",
    options: ["undervisande", "underhållande", "förvirrande", "vilseledande"],
    difficulty: 3,
    example: "Boken hade ett didaktiskt syfte."
  },
  {
    word: "apokalyps",
    meaning: "undergång, världens slut",
    correctAnswer: "undergång",
    options: ["undergång", "begynnelse", "uppståndelse", "skapelse"],
    difficulty: 3,
    example: "Filmen skildrade en kommande apokalyps."
  },
  {
    word: "esoterik",
    meaning: "hemlig lära för invigda",
    correctAnswer: "hemlig lära",
    options: ["hemlig lära", "allmänbildning", "offentlig kunskap", "folkvisdom"],
    difficulty: 3,
    example: "Han ägnade sig åt esoterik."
  },
  {
    word: "hybris",
    meaning: "övermod, överdrivet självförtroende",
    correctAnswer: "övermod",
    options: ["övermod", "ödmjukhet", "försiktighet", "blygsmalhet"],
    difficulty: 3,
    example: "Hans hybris ledde till hans fall."
  },
  {
    word: "immanent",
    meaning: "inneboende",
    correctAnswer: "inneboende",
    options: ["inneboende", "utvärtes", "extern", "yttre"],
    difficulty: 3,
    example: "Det finns en immanent logik i systemet."
  },
  {
    word: "paradigm",
    meaning: "mönster, förebild",
    correctAnswer: "mönster",
    options: ["mönster", "avvikelse", "undantag", "anomali"],
    difficulty: 3,
    example: "Det krävdes ett paradigmskifte i forskningen."
  },
  {
    word: "sofism",
    meaning: "spetsfundig felslutning",
    correctAnswer: "spetsfundig felslutning",
    options: ["spetsfundig felslutning", "logisk slutsats", "bevisad sanning", "välgrundad teori"],
    difficulty: 3,
    example: "Hans argument var ren sofism."
  },
  {
    word: "antinomi",
    meaning: "motsägelse mellan två lagar",
    correctAnswer: "motsägelse",
    options: ["motsägelse", "harmoni", "överensstämmelse", "samklang"],
    difficulty: 3,
    example: "Det finns en antinomi i lagstiftningen."
  },
  {
    word: "synkretism",
    meaning: "sammanblandning av olika läror",
    correctAnswer: "sammanblandning av läror",
    options: ["sammanblandning av läror", "renlärig tro", "separation", "åtskillnad"],
    difficulty: 3,
    example: "Religionen präglades av synkretism."
  },
  {
    word: "hermetisk",
    meaning: "helt tillsluten, svårtillgänglig",
    correctAnswer: "helt tillsluten",
    options: ["helt tillsluten", "öppen", "tillgänglig", "välkomnande"],
    difficulty: 3,
    example: "Texten var hermetiskt sluten för utomstående."
  },
  {
    word: "anakronism",
    meaning: "något tidsmässigt felplacerat",
    correctAnswer: "tidsmässigt felplacerat",
    options: ["tidsmässigt felplacerat", "tidsenligt", "modernt", "aktuellt"],
    difficulty: 3,
    example: "Filmen innehöll flera anakronismer."
  },
  {
    word: "solipsism",
    meaning: "uppfattningen att endast jaget existerar",
    correctAnswer: "endast jaget existerar",
    options: ["endast jaget existerar", "tro på yttre värld", "altruism", "kollektivism"],
    difficulty: 3,
    example: "Filosofen anklagades för solipsism."
  },
  {
    word: "apati",
    meaning: "likgiltighet, känslokyla",
    correctAnswer: "likgiltighet",
    options: ["likgiltighet", "entusiasm", "engagemang", "passion"],
    difficulty: 3,
    example: "Han försjönk i apati efter förlusten."
  },
  {
    word: "nihilism",
    meaning: "förnekande av alla värden",
    correctAnswer: "förnekande av värden",
    options: ["förnekande av värden", "stark tro", "optimism", "idealism"],
    difficulty: 3,
    example: "Hans nihilism präglade hela hans filosofi."
  },
  {
    word: "ockupera",
    meaning: "besätta, uppta",
    correctAnswer: "besätta",
    options: ["besätta", "överge", "lämna", "frigöra"],
    difficulty: 3,
    example: "Tankarna ockuperade hela hennes medvetande."
  },
  {
    word: "kasuistik",
    meaning: "fallbaserad argumentation",
    correctAnswer: "fallbaserad argumentation",
    options: ["fallbaserad argumentation", "generell princip", "abstrakt teori", "universell lag"],
    difficulty: 3,
    example: "Juristen ägnade sig åt juridisk kasuistik."
  },
  {
    word: "sarkasm",
    meaning: "bitande hån",
    correctAnswer: "bitande hån",
    options: ["bitande hån", "ärligt beröm", "vänlig kritik", "uppmuntran"],
    difficulty: 3,
    example: "Han dryper av sarkasm."
  },
  {
    word: "pedantisk",
    meaning: "överdrivet noggrann med detaljer",
    correctAnswer: "överdrivet noggrann",
    options: ["överdrivet noggrann", "slarvig", "slapp", "nonchalant"],
    difficulty: 3,
    example: "Hans pedantiska stil irriterade kollegorna."
  },
  {
    word: "exeges",
    meaning: "texttolkning, utläggning",
    correctAnswer: "texttolkning",
    options: ["texttolkning", "textproduktion", "författande", "diktning"],
    difficulty: 3,
    example: "Bibeln kräver noggrann exeges."
  },
  {
    word: "kontingent",
    meaning: "tillfällig, icke nödvändig",
    correctAnswer: "tillfällig",
    options: ["tillfällig", "nödvändig", "oundviklig", "säker"],
    difficulty: 3,
    example: "Historiska händelser är ofta kontingenta."
  },
  {
    word: "recidiv",
    meaning: "återfall i brott eller sjukdom",
    correctAnswer: "återfall",
    options: ["återfall", "förbättring", "tillfrisknande", "framsteg"],
    difficulty: 3,
    example: "Det fanns risk för recidiv."
  },
  {
    word: "polyvalent",
    meaning: "mångtydig, med flera betydelser",
    correctAnswer: "mångtydig",
    options: ["mångtydig", "entydig", "klar", "precis"],
    difficulty: 3,
    example: "Symbolen är polyvalent."
  },
  {
    word: "epifenom",
    meaning: "bisak, sekundärt fenomen",
    correctAnswer: "sekundärt fenomen",
    options: ["sekundärt fenomen", "huvudorsak", "grundläggande förklaring", "primär faktor"],
    difficulty: 3,
    example: "Medvetandet betraktades som ett epifenom."
  },
  {
    word: "tautologi",
    meaning: "onödig upprepning, cirkelresonemang",
    correctAnswer: "onödig upprepning",
    options: ["onödig upprepning", "motsägelse", "logisk slutledning", "nytt argument"],
    difficulty: 3,
    example: "Uttalandet var en ren tautologi."
  }
];

// Funktion för att få slumpmässiga ord baserat på svårighetsgrad
export const getWordsByDifficulty = (difficulty) => {
  return wordBank.filter(word => word.difficulty === difficulty);
};

// Funktion för att få slumpmässiga ord för övning
export const getRandomWords = (count, difficulty = null) => {
  let words = difficulty ? getWordsByDifficulty(difficulty) : [...wordBank];
  const shuffled = words.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

// Funktion för att få dagens ord baserat på datum
export const getDailyWords = (count = 10) => {
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();

  // Skapa en enkel seedbaserad "slumpmässighet" för att få samma ord varje dag
  const shuffled = [...wordBank].sort((a, b) => {
    const hashA = (seed * wordBank.indexOf(a) * 31) % 1000;
    const hashB = (seed * wordBank.indexOf(b) * 31) % 1000;
    return hashA - hashB;
  });

  return shuffled.slice(0, count);
};

export default wordBank;
