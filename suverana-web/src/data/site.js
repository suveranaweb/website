// All editable content for the sections below the hero.

// day: working day shown on the ruler for each step. PLACEHOLDER schedule: edit before launch.
export const STEPS = [
  {
    number: '01',
    day: 1,
    title: 'Izberete stil',
    text: 'Preglejte 5 živih primerov in izberite tistega, ki najbolj ustreza vašemu podjetju.',
  },
  {
    number: '02',
    day: 3,
    title: 'Prilagodimo vsebino',
    text: 'Vnesemo vaše storitve, fotografije, delovni čas in barve. Brez kompliciranja.',
  },
  {
    number: '03',
    day: 5,
    title: 'Objava',
    text: 'V nekaj dneh je vaša nova, hitra in mobilno prilagojena stran pripravljena na spletu.',
  },
]

// image: 16:10 screenshot of the demo's first screen. previewUrl: the live demo, see tools/demos.js.
export const TEMPLATES = [
  {
    id: '01',
    title: 'Obrtniki & Storitve',
    text: 'Vodovodarji, električarji, gradbeništvo',
    image: '/primeri/01.webp',
    previewUrl: '/demo1/',
  },
  {
    id: '02',
    title: 'Lepota & Wellness',
    text: 'Frizerski saloni, kozmetika, masaže',
    image: '/primeri/02.webp',
    previewUrl: '/demo2/',
  },
  {
    id: '03',
    title: 'Gostinstvo',
    text: 'Restavracije, kavarne, pizzerije',
    image: '/primeri/03.webp',
    previewUrl: '/demo3/',
  },
  {
    id: '04',
    title: 'Strokovne storitve',
    text: 'Računovodstvo, odvetniki, zobozdravniki',
    image: '/primeri/04.webp',
    previewUrl: '/demo4/',
  },
  {
    id: '05',
    title: 'Lokalna trgovina',
    text: 'Saloni, butiki, prodajalne',
    image: '/primeri/05.webp',
    previewUrl: '/demo5/',
  },
]

// Single offer; the price is a starting price ("od").
export const PRICE = {
  amount: '300 €',
  text: 'Izdelava spletne strani za podjetja, ki potrebujejo urejeno in hitro predstavitev.',
  features: [
    'Eden izmed 5 dizajnov',
    'Vaše besedilo, fotografije in barve',
    'Prilagojeno za telefon in tablico',
    'Kontaktni obrazec in zemljevid',
    'Objava na vaši domeni',
  ],
}

export const FAQ = [
  {
    question: 'Kako hitro bo stran pripravljena?',
    answer:
      'Običajno v nekaj dneh po tem, ko prejmemo vaše podatke in fotografije. Točen rok vam potrdimo pred začetkom dela.',
  },
  {
    question: 'Kdo poskrbi za gostovanje in domeno?',
    answer:
      'Za gostovanje in objavo poskrbimo mi. Če domeno že imate, jo povežemo z novo stranjo. Če je še nimate, vam jo pomagamo izbrati in registrirati.',
  },
  {
    question: 'Ali bo stran dobro delovala na telefonu?',
    answer: 'Da. Vsi dizajni so prilagojeni telefonom, tablicam in računalnikom, delovanje pa preverimo pred objavo.',
  },
]
