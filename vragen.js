// Alle teksten van de quiz. Pas ze gerust aan en ververs daarna quiz.html.
// Posities: NPO Radio 2 Top 2000, editie 2026. Lager getal = hoger in de lijst.
const SAMPLE_SECONDEN = 12; // lengte van de samples in de top 10, maximaal 30
const RONDES = [
 // p = positie, m = adres van de sample bij Apple (of url = volledig adres), start en duur = welk stuk je hoort
 {type:"top10", naam:"De top 10",
  kort:"Schrijf de tien hoogste nummers van dit jaar op. Daarna onthullen we ze van 10 naar 1.",
  opwarmer:true, punten:"Opwarmer: iedereen speelt voor zichzelf",
  klein:"Er zijn nog geen teams en geen punten. Die komen vanaf ronde 2.",
  schrijf:"Schrijf de top 10 van 2026 op", schrijfKort:"De volgorde maakt niet uit.", tijd:180, items:[
   {t:"Jolene",a:"Dolly Parton",p:10,url:"https://p.scdn.co/mp3-preview/dd703b76c54a7467f6a78861aa1500b541b7e6b8",start:8.9,duur:8.5,uit:.6},
   {t:"Wish You Were Here",a:"Pink Floyd",p:9,url:"https://p.scdn.co/mp3-preview/0edff8bd71d0208db995fe9aa54ed05b0cc2eaf9",start:1.9,duur:13.8,uit:.8},
   {t:"Stairway to Heaven",a:"Led Zeppelin",p:8,m:"AudioPreview211/v4/a2/e9/c8/a2e9c8fb-e282-9e9d-b5f9-d44fadb07e1e/mzaf_13939222705716798166"},
   {t:"Roller Coaster",a:"Danny Vera",p:7,m:"AudioPreview221/v4/0e/71/02/0e7102b0-7e8f-bef2-f036-1e12543905e3/mzaf_14445482226567926523"},
   {t:"Avond",a:"Boudewijn de Groot",p:6,m:"AudioPreview211/v4/78/28/8e/78288ea9-b7fb-1e2b-b9ea-a5c44cf558a6/mzaf_10609600025218390578"},
   {t:"Black",a:"Pearl Jam",p:5,m:"AudioPreview221/v4/a7/98/a4/a798a4a2-dc88-1dcc-8afa-c14998734b1c/mzaf_8383293445281438560"},
   {t:"Fix You",a:"Coldplay",p:4,m:"AudioPreview221/v4/e5/42/e3/e542e340-a45c-695e-e0b8-6155e222ebc0/mzaf_14955746616030397665"},
   {t:"Hotel California",a:"Eagles",p:3,m:"AudioPreview211/v4/7b/7d/84/7b7d84d1-52e9-7fac-0a4b-8fde4dc5acaa/mzaf_3506302354204978680"},
   {t:"Piano Man",a:"Billy Joel",p:2,m:"AudioPreview211/v4/8e/e4/51/8ee451b3-a74e-25fa-be4e-09ce04a39df0/mzaf_13595078232063121698"},
   {t:"Bohemian Rhapsody",a:"Queen",p:1,m:"AudioPreview211/v4/e5/0d/39/e50d39be-3ad2-e90a-9bab-563b556c7bbb/mzaf_5737442865948454180",start:16.2,duur:13.6}]},

 // a = links, b = rechts: [titel, artiest, positie, sleutel in samples.js]
 {type:"hoger", naam:"Hoger of lager",
  kort:"Welk van de twee nummers staat hoger in de Top 2000? Schrijf links of rechts op.",
  punten:"2 punten per goed antwoord", items:[
   {a:["Mr. Brightside","The Killers",43,"mr-brightside"], b:["Wonderwall","Oasis",98,"wonderwall"]},
   {a:["Titanium","David Guetta & Sia",779,"titanium"], b:["Wake Me Up","Avicii",454,"wake-me-up"]},
   {a:["Zoutelande","BLØF & Geike Arnaert",166,"zoutelande"], b:["Brabant","Guus Meeuwis",86,"brabant"]},
   {a:["Sterrenstof","De Jeugd van Tegenwoordig",192,"sterrenstof"], b:["Bloed, zweet en tranen","André Hazes",213,"bloed-zweet-en-tranen"]},
   {a:["Lose Yourself","Eminem",57,"lose-yourself"], b:["Viva la Vida","Coldplay",45,"viva-la-vida"]}]},

 // k = de keuzes A t/m D, goed = de juiste letter, tijd = seconden op de klok
 {type:"mixer", naam:"Liedjesmixer",
  kort:"Je hoort vijftien liedjes in één minuut, elk maar vier seconden. Onthoud er zoveel mogelijk.",
  punten:"2 punten per 3 goede titels", klein:"Pennen neer tijdens het luisteren. Daarna heb je een minuut om te schrijven.",
  schrijf:"Schrijf op welke liedjes je hoorde", schrijfKort:"Alleen de titel is genoeg.", tijd:60, items:[
   {t:"We Will Rock You", a:"Queen", in:0.1, url:"AudioPreview221/v4/28/62/97/2862970f-14bb-0e63-64b4-bf6fe00cdc0e/mzaf_1237273429870231608"},
   {t:"Uptown Funk", a:"Mark Ronson & Bruno Mars", in:8.2, deezer:92734438},
   {t:"Dancing Queen", a:"ABBA", in:23, url:"AudioPreview211/v4/9a/c1/a4/9ac1a457-6b2d-91f2-a74a-5e2ee7241d69/mzaf_15132640738584640960"},
   {t:"Highway to Hell", a:"AC/DC", in:9, url:"AudioPreview211/v4/d0/54/a9/d054a909-fe00-757a-b5fb-3760ea7cdf13/mzaf_15087080229874880055"},
   {t:"Africa", a:"Toto", in:25.9, url:"AudioPreview211/v4/bb/3d/07/bb3d07a3-b3af-2c99-5c9f-eb72796268c2/mzaf_11871467005041854011"},
   {t:"Rolling in the Deep", a:"Adele", in:11, deezer:8110298},
   {t:"Het Is Een Nacht", a:"Guus Meeuwis", in:2.2, url:"AudioPreview115/v4/ee/4a/75/ee4a7596-a4c3-b26b-8952-994ba7ece026/mzaf_10159820890090088684"},
   {t:"Levels", a:"Avicii", in:5, deezer:14383880},
   {t:"Billie Jean", a:"Michael Jackson", in:5.4, url:"AudioPreview221/v4/67/ed/81/67ed8159-b907-58ca-5d12-cb9438763271/mzaf_429160696649267640"},
   {t:"Smells Like Teen Spirit", a:"Nirvana", in:8, url:"AudioPreview221/v4/65/49/4e/65494e02-b6d3-26d8-6b0c-9bd98dcf4d5d/mzaf_7665413316386155700"},
   {t:"Shape of You", a:"Ed Sheeran", in:7.5, url:"AudioPreview211/v4/cc/be/d1/ccbed15d-fec9-e47f-b110-947b068e1e82/mzaf_3029954038976757358"},
   {t:"Stayin' Alive", a:"Bee Gees", in:13, url:"AudioPreview221/v4/36/ed/d6/36edd6a5-2093-3aea-43f3-318f2b75373b/mzaf_14646237435212422067"},
   {t:"Poker Face", a:"Lady Gaga", in:18.4, deezer:2603558},
   {t:"September", a:"Earth, Wind & Fire", in:7.6, url:"AudioPreview221/v4/3d/87/3a/3d873a69-725f-8560-00b3-ffa38df4d526/mzaf_3488042292485014542"},
   {t:"Don't Look Back in Anger", a:"Oasis", in:23.2, url:"AudioPreview211/v4/c8/42/21/c84221cb-216b-f5bb-b7d4-338c81f1d469/mzaf_10329838617909116351"}]},

 {type:"quiz", naam:"Kennisquiz",
  kort:"Vijf vragen over de geschiedenis van de Top 2000. Schrijf A, B, C of D op.",
  punten:"2 punten per goed antwoord", tijd:20, items:[
   {v:"In welk jaar was de eerste Top 2000?",
    k:["1989","1995","1999","2004"], goed:"C",
    weetje:"Het was bedoeld als eenmalige actie rond de millenniumwisseling."},
   {v:"Welk nummer stootte Bohemian Rhapsody in 2005 als eerste van de troon?",
    k:["Hotel California van Eagles","Avond van Boudewijn de Groot","Radar Love van Golden Earring","Brothers in Arms van Dire Straits"], goed:"B",
    weetje:"Dat lukte dankzij een actie van radio-dj Bert Kranenbarg."},
   {v:"Hoe stemden luisteraars bij de allereerste editie?",
    k:["Per sms","Via teletekst","Bellen naar de studio","Met een formulier uit de krant, per post"], goed:"D",
    weetje:"Alle 2000 nummers stonden afgedrukt in de gratis krant Sp!ts."},
   {v:"Welk nummer stond nog nooit op 1?",
    k:["Hotel California","Stairway to Heaven","Imagine","Roller Coaster"], goed:"B",
    weetje:"De andere drie wel: in 2010 en 2014, in 2015 en in 2020."},
   {v:"Hoe vaak stond Bohemian Rhapsody op 1 in 28 edities?",
    k:["13 keer","18 keer","23 keer","28 keer"], goed:"C",
    weetje:"Sinds 2021 staat het nummer weer elk jaar op 1."}]}
];
