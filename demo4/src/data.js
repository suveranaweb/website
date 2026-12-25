import {
  Building2,
  Calculator,
  CircleUserRound,
  CloudUpload,
  ReceiptText,
  Scale,
  Users,
} from 'lucide-react'

// Vsa vsebina predloge je zbrana tukaj – za novo stranko zamenjajte te podatke.

export const company = {
  brand: 'Računovodstvo Modri',
  legalName: 'Modri svetovanje d.o.o.',
  address: 'Cesta talcev 8, 3320 Velenje',
  phone: '+386 3 897 12 34',
  phoneHref: 'tel:+38638971234',
  email: 'info@modri-svetovanje.si',
  registrationNumber: '6123456000',
  taxNumber: 'SI61234567',
  court: 'Okrožno sodišče v Celju',
  capital: '7.500,00 €',
}

export const navLinks = [
  { href: '#storitve', label: 'Storitve' },
  { href: '#sodelovanje', label: 'Kako sodelujemo' },
  { href: '#reference', label: 'Reference' },
  { href: '#faq', label: 'FAQ' },
]

export const trustIndicators = [
  '15+ let izkušenj',
  '120+ zadovoljnih podjetij',
  'Digitalno poslovanje brez papirjev',
]

export const services = [
  {
    icon: Calculator,
    title: 'Računovodstvo za s.p. in d.o.o.',
    text: 'Vodimo vaše poslovne knjige, pripravimo obračune DDV in letna poročila ter poskrbimo, da so vsi roki ujeti.',
    items: ['Glavna knjiga in davčne evidence', 'Obračun DDV', 'Letno poročilo za AJPES in FURS'],
  },
  {
    icon: Scale,
    title: 'Davčno svetovanje in optimizacija',
    text: 'Preverimo, katere olajšave vam pripadajo, in davčne posledice pojasnimo, preden se odločite.',
    items: ['Davčne olajšave in načrtovanje', 'Izbira načina obdavčitve', 'Pomoč pri davčnem nadzoru'],
  },
  {
    icon: Users,
    title: 'Obračun plač in kadrovska podpora',
    text: 'Plače obračunamo pravočasno, uredimo prijave in odjave ter pripravimo kadrovsko dokumentacijo.',
    items: ['Plače, regres in potni nalogi', 'Prijave v socialna zavarovanja', 'Pogodbe o zaposlitvi'],
  },
  {
    icon: Building2,
    title: 'Pomoč pri ustanovitvi podjetja',
    text: 'Pomagamo vam izbrati med s.p. in d.o.o. ter vas vodimo od prve ideje do prvega izdanega računa.',
    items: ['Izbira pravne oblike', 'Priprava na registracijo', 'Ureditev prvih davčnih prijav'],
  },
]

export const stats = [
  { value: 15, decimals: 0, suffix: '', label: 'let izkušenj' },
  { value: 120, decimals: 0, suffix: '+', label: 'aktivnih strank' },
  { value: 99.8, decimals: 1, suffix: ' %', label: 'točnost oddaje poročil' },
]

export const values = [
  {
    icon: CircleUserRound,
    title: 'Osebni skrbnik',
    text: 'Vaše podjetje pozna ena oseba. Pokličete jo neposredno in odgovor dobite brez prevezovanja.',
  },
  {
    icon: CloudUpload,
    title: 'Popolna digitalizacija',
    text: 'Račun fotografirate ali posredujete po e-pošti. Dokumenti so urejeni in vedno na voljo.',
  },
  {
    icon: ReceiptText,
    title: 'Jasna mesečna cena brez skritih stroškov',
    text: 'Obseg storitev in cena sta zapisana v ponudbi. Morebitno dodatno delo vedno potrdite vnaprej.',
  },
]

export const steps = [
  {
    number: '01',
    title: 'Brezplačen uvodni posvet',
    text: 'Spoznamo vaše poslovanje in obseg dokumentov. Pogovor traja približno 30 minut, v pisarni ali prek spleta.',
  },
  {
    number: '02',
    title: 'Jasna ponudba in prehod',
    text: 'Prejmete pisno ponudbo s fiksno ceno. Ko jo potrdite, uredimo brezhiben prenos iz prejšnjega servisa.',
  },
  {
    number: '03',
    title: 'Brezskrbno mesečno poslovanje',
    text: 'Vsak mesec prejmete redna poročila in sprotne nasvete, zato vedno veste, kako posluje vaše podjetje.',
  },
]

export const testimonials = [
  {
    quote:
      'Z več gradbišči in petindvajsetimi zaposlenimi je bila papirologija prej nočna mora. Zdaj so plače obračunane pravočasno, pred vsako večjo investicijo pa pokličem svojo skrbnico in v desetih minutah vem, kaj to pomeni za davke.',
    name: 'Andrej K.',
    role: 'direktor gradbenega podjetja, d.o.o.',
    place: 'Velenje',
  },
  {
    quote:
      'Račune fotografiram s telefonom in s tem je moje delo končano. Končno se ukvarjam s projekti, ne s fasciklom.',
    name: 'Luka P.',
    role: 'samostojni arhitekt, s.p.',
    place: 'Celje',
  },
  {
    quote:
      'Pri prodaji v tujino me je najbolj skrbel DDV. Vse so mi razložili v razumljivem jeziku in uredili brez zapletov.',
    name: 'Maja R.',
    role: 'lastnica spletne trgovine',
    place: 'Slovenj Gradec',
  },
]

export const faqs = [
  {
    q: 'Kako poteka menjava računovodstva?',
    a: 'Preprosteje, kot si večina predstavlja. Preverite odpovedni rok pri trenutnem servisu, mi pa se z njim dogovorimo za prevzem poslovnih knjig, bilanc in dokumentacije. Zamenjava je mogoča tudi med letom in običajno traja od dva do štiri tedne.',
  },
  {
    q: 'Ali poslujete popolnoma digitalno?',
    a: 'Da. Dokumente nam pošljete po e-pošti, naložite v skupno mapo ali posredujete kot e-račun. Če imate še vedno raje papir, ga lahko prinesete v pisarno v Velenju in ga digitaliziramo mi.',
  },
  {
    q: 'Kakšna je okvirna mesečna cena?',
    a: 'Za s.p. se cene začnejo pri približno 70 € na mesec, za d.o.o. pri približno 150 € na mesec, brez DDV. Končna cena je odvisna od števila dokumentov, zaposlenih in tega, ali ste zavezanec za DDV. Točen znesek prejmete v pisni ponudbi po uvodnem posvetu.',
  },
  {
    q: 'Ali nudite pomoč pri odprtju s.p. ali d.o.o.?',
    a: 'Seveda. Skupaj preverimo, katera oblika je za vas primernejša, pripravimo podatke za registracijo na točki SPOT ali pri notarju ter uredimo prve davčne prijave. Vključimo se lahko že, ko imate samo idejo.',
  },
]

export const legalFormOptions = ['s.p.', 'popoldanski s.p.', 'd.o.o.', 'v ustanavljanju']

export const documentOptions = ['do 20', '20–50', '51–150', 'več kot 150', 'še ne vem']

// Primer aprila, ki se začne na četrtek.
export const calendar = {
  leadingBlanks: 3,
  days: 30,
  deadlines: [
    { day: 9, label: 'Obračun plač', done: true, slip: 'Plačilne liste' },
    { day: 15, label: 'Obračun prispevkov za s.p.', done: true, slip: 'Obračun OPSVZ' },
    { day: 20, label: 'Plačilo prispevkov', done: true, slip: 'Plačilni nalog' },
    { day: 30, label: 'Obračun DDV', done: false },
  ],
}
