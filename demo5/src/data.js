import miza from './assets/miza.webp'
import okrogla from './assets/okrogla.webp'
import kuhinja from './assets/kuhinja.webp'
import omara from './assets/omara.webp'
import klop from './assets/klop.webp'
import deska from './assets/deska.webp'
import lesHrast from './assets/lesHrast.webp'
import lesOreh from './assets/lesOreh.webp'

export const COMPANY = {
  name: 'Mizarstvo Hrastnik',
  legal: 'Mizarstvo Hrastnik, Luka Hrastnik s.p.',
  address: 'Industrijska cesta 14, 3320 Velenje',
  phone: '+386 40 777 333',
  phoneHref: 'tel:+38640777333',
  email: 'info@mizarstvo-hrastnik.si',
  emailHref: 'mailto:info@mizarstvo-hrastnik.si',
  reg: '4433221000',
  vat: 'SI44332211',
}

export const NAV = [
  { label: 'Katalog', href: '#katalog' },
  { label: 'Po meri', href: '#po-meri' },
  { label: 'Materiali', href: '#materiali' },
  { label: 'Delavnica', href: '#delavnica' },
]

export const CATEGORIES = [
  { id: 'vsi', label: 'Vsi izdelki' },
  { id: 'mize', label: 'Jedilne mize' },
  { id: 'kuhinje', label: 'Kuhinje & Omare' },
  { id: 'manjsi', label: 'Manjši izdelki' },
]

export const PRODUCTS = [
  {
    id: 'paka',
    category: 'mize',
    name: 'Jedilna miza Paka',
    image: miza,
    alt: 'Pravokotna jedilna miza iz masivnega hrasta s štirimi nogami',
    spec: 'Masivni hrast, debelina 4 cm',
    dimensions: 'po meri, dolžina do 300 cm',
    price: 'od 890 €',
    description:
      'Miza z ravnimi linijami in rahlo zoženimi nogami. Ploščo zlepimo iz širokih lamel, ki jih izberemo tako, da se letnice lepo nadaljujejo po vsej dolžini.',
    materials: ['Plošča in noge iz masivnega hrasta', 'Naravno olje, primerno za stik z živili', 'Noge se za prevoz odvijejo'],
    lead: '3–5 tednov',
  },
  {
    id: 'salek',
    category: 'mize',
    name: 'Okrogla miza Šalek',
    image: okrogla,
    alt: 'Okrogla miza iz oreha s poševnimi nogami',
    spec: 'Masivni oreh, debelina 3,5 cm',
    dimensions: 'po meri, premer 90–150 cm',
    price: 'od 1.290 €',
    description:
      'Okrogla miza za štiri do šest oseb. Poševne noge so pomaknjene proti sredini, zato se nihče ne zadeva ob vogale in stole razporedite, kakor želite.',
    materials: ['Masivni oreh, spodnji rob plošče posnet', 'Križna vez iz istega lesa', 'Naravno olje z voskom'],
    lead: '4–6 tednov',
  },
  {
    id: 'kozjak',
    category: 'kuhinje',
    name: 'Kuhinja Kozjak',
    image: kuhinja,
    alt: 'Kuhinja s hrastovimi frontami, temnim pultom in odprto polico',
    spec: 'Hrastove fronte, temen kompaktni pult',
    dimensions: 'po meri vašega prostora',
    price: 'od 5.900 €',
    description:
      'Kuhinja brez vidnih ročajev, z odprto polico iz masivnega hrasta. Pred izdelavo pridemo na izmero in skupaj določimo razpored elementov.',
    materials: ['Furnirane hrastove fronte, masivna polica', 'Kompaktni pult, odporen na vodo in vročino', 'Vodila in tečaji z mehkim zapiranjem'],
    lead: '8–10 tednov',
  },
  {
    id: 'velunja',
    category: 'kuhinje',
    name: 'Garderobna omara Velunja',
    image: omara,
    alt: 'Visoka hrastova omara z odprto nišo, klopjo in obešalniki',
    spec: 'Hrast, zaprti del in odprta niša s klopjo',
    dimensions: 'po meri, višina do stropa',
    price: 'od 1.890 €',
    description:
      'Omara za predsobo, ki združi zaprto shrambo, klop za obuvanje in letvice z obešalniki. Prilagodimo jo tudi poševnim stropom in nišam.',
    materials: ['Furnirana hrastova vrata, masivni robovi', 'Letvice in klop iz masivnega hrasta', 'Obešalniki iz oreha'],
    lead: '6–8 tednov',
  },
  {
    id: 'lokovica',
    category: 'manjsi',
    name: 'Klop Lokovica',
    image: klop,
    alt: 'Nizka klop iz oreha s poševnimi nogami in blazino',
    spec: 'Masivni oreh, debelina 4 cm',
    dimensions: 'po meri, dolžina 80–200 cm',
    price: 'od 320 €',
    description:
      'Klop za jedilno mizo, predsobo ali ob vznožje postelje. Izdelamo jo tudi iz hrasta, da se ujema z mizo, ki jo že imate.',
    materials: ['Masivni oreh ali hrast', 'Noge v sedišče vpete s klasičnimi lesnimi vezmi', 'Blazina ni vključena v ceno'],
    lead: '3–4 tedne',
  },
  {
    id: 'skale',
    category: 'manjsi',
    name: 'Rezalna deska Škale',
    image: deska,
    alt: 'Dve rezalni deski z ročajem, iz hrasta in oreha',
    spec: 'Masivni hrast ali oreh, debelina 2,5 cm',
    dimensions: 'po meri, npr. 40 × 27 cm',
    price: 'od 45 €',
    description:
      'Deska za kuhinjo ali serviranje, z zaobljenimi robovi in luknjo za obešanje. Primerna je tudi za darilo, na željo vanjo vžgemo napis.',
    materials: ['Masivni hrast ali oreh', 'Olje, primerno za stik z živili', 'Pomivanje na roke'],
    lead: '1–2 tedna',
  },
]

export const OTHER_OPTIONS = ['Jedilna miza po meri', 'Kuhinja ali omara po meri', 'Manjši izdelek po meri', 'Drugo']

export const STEPS = [
  {
    n: '01',
    title: 'Vaša ideja in mere',
    text: 'Pošljite nam skico, fotografijo ali osnovne dimenzije. Dovolj je tudi risba na roko.',
  },
  {
    n: '02',
    title: 'Izbira lesa in ponudba',
    text: 'Svetujemo pri izbiri lesa in obdelave ter pripravimo fiksno ponudbo. Cena se kasneje ne spreminja.',
  },
  {
    n: '03',
    title: 'Izdelava in montaža',
    text: 'Izdelek natančno in ročno izdelamo v delavnici, nato ga dostavimo na vaš naslov in zmontiramo.',
  },
]

export const WOODS = [
  {
    title: 'Slavonski in slovenski hrast',
    image: lesHrast,
    alt: 'Hrastove deske od blizu, vidne letnice',
    text: 'Trd, gost in odporen. Naša prva izbira za jedilne mize in vse, kar je vsak dan v uporabi. Z leti dobi toplejši, medeni ton.',
  },
  {
    title: 'Ameriški oreh',
    image: lesOreh,
    alt: 'Temne orehove deske od blizu',
    text: 'Temnejši les z mirno, valovito teksturo. Priporočamo ga za okrogle mize, klopi in kose, ki naj v prostoru izstopajo.',
  },
  {
    title: 'Naravno oljenje brez lakov',
    text: 'Olje se vpije v les in ga zaščiti, površina pa ostane topla na dotik. Prasko doma pobrusite in znova naoljite.',
  },
]

export const LEGAL = {
  zasebnost: {
    title: 'Politika zasebnosti',
    paragraphs: [
      `Upravljavec osebnih podatkov je ${COMPANY.legal}, ${COMPANY.address}.`,
      'Podatke, ki jih vpišete v obrazec (ime, e-pošta, telefon, opis izdelka in priložena datoteka), uporabimo izključno za pripravo odgovora in ponudbe. Ne posredujemo jih tretjim osebam za trženje.',
      `Kadar koli lahko zahtevate vpogled, popravek ali izbris podatkov na ${COMPANY.email}.`,
      'Besedilo je vzorčno in ga je treba pred objavo spletne strani pravno prilagoditi.',
    ],
  },
  piskotki: {
    title: 'Piškotki',
    paragraphs: [
      'Ta spletna stran ne uporablja analitičnih ali oglaševalskih piškotkov, zato vas ne prosimo za privolitev.',
      'Pisave se naložijo z istega strežnika kot stran, brez povezave do zunanjih ponudnikov.',
      'Besedilo je vzorčno. Če boste dodali analitiko ali vgrajene zemljevide, ga dopolnite.',
    ],
  },
}
