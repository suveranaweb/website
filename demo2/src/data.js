import { Eye, Flower2, Hand, HandHeart } from 'lucide-react'

export const company = {
  legal: 'Aura, Maja Novak s.p.',
  street: 'Rudarska cesta 15',
  city: '3320 Velenje',
  phone: '+386 31 234 567',
  phoneHref: 'tel:+38631234567',
  email: 'info@studio-aura.si',
  registration: '9876543000',
  tax: 'SI87654321',
}

export const nav = [
  { href: '#storitve', label: 'Storitve' },
  { href: '#cenik', label: 'Cenik' },
  { href: '#ekipa', label: 'Ekipa' },
  { href: '#delovni-cas', label: 'Delovni čas' },
]

const service = (id, name, minutes, price) => ({ id, name, minutes, price })

export const categories = [
  {
    id: 'obraz',
    tab: 'Nega obraza',
    title: 'Nega obraza',
    icon: Flower2,
    text: 'Čiščenje, vlaženje in učvrstitev kože. Pred vsako nego skupaj pregledamo, kaj vaša koža ta hip potrebuje.',
    services: [
      service('ekspresna-nega', 'Ekspresna osvežitev obraza', 30, 32),
      service('vlazilna-nega', 'Vlažilna nega Aura', 60, 55),
      service('globinsko-ciscenje', 'Globinsko čiščenje obraza', 75, 59),
      service('nega-obcutljiva', 'Pomirjujoča nega za občutljivo kožo', 60, 57),
      service('ucvrstitvena-nega', 'Učvrstitvena nega z masažo obraza', 90, 74),
    ],
  },
  {
    id: 'masaze',
    tab: 'Masaže',
    title: 'Terapevtske & sprostitvene masaže',
    icon: HandHeart,
    text: 'Za zakrčen vrat po delovnem tednu ali uro popolnega miru. Pritisk vedno prilagodimo vam.',
    services: [
      service('refleksna-stopala', 'Refleksna masaža stopal', 40, 35),
      service('terapevtska-hrbet', 'Terapevtska masaža hrbta in vratu', 45, 42),
      service('sprostitvena', 'Sprostitvena masaža celega telesa', 60, 52),
      service('vroci-kamni', 'Masaža z vročimi kamni', 75, 65),
      service('aromaterapevtska', 'Aromaterapevtska masaža', 90, 72),
    ],
  },
  {
    id: 'nohti',
    tab: 'Nohti',
    title: 'Manikura & pedikura',
    icon: Hand,
    text: 'Urejeni nohti in negovana koža, z lakiranjem ali brez. Pribor po vsaki stranki steriliziramo.',
    services: [
      service('klasicna-manikura', 'Klasična manikura', 45, 25),
      service('manikura-trajni-lak', 'Manikura s trajnim lakom', 60, 32),
      service('geliranje', 'Geliranje naravnih nohtov', 90, 45),
      service('estetska-pedikura', 'Estetska pedikura', 60, 38),
      service('pedikura-trajni-lak', 'Pedikura s trajnim lakom', 75, 44),
    ],
  },
  {
    id: 'obrvi',
    tab: 'Obrvi & trepalnice',
    title: 'Urejanje obrvi & trepalnic',
    icon: Eye,
    text: 'Oblika, ki sledi potezam vašega obraza, in naraven videz, ki zdrži tudi brez ličil.',
    services: [
      service('oblikovanje-obrvi', 'Oblikovanje obrvi', 20, 12),
      service('barvanje-obrvi', 'Oblikovanje in barvanje obrvi', 35, 22),
      service('barvanje-trepalnic', 'Barvanje trepalnic', 25, 15),
      service('laminacija-obrvi', 'Laminacija obrvi', 45, 38),
      service('lifting-trepalnic', 'Lifting trepalnic z barvanjem', 60, 45),
    ],
  },
]

export const allServices = categories.flatMap((c) => c.services)

export const team = [
  {
    id: 'maja',
    name: 'Maja Novak',
    role: 'Ustanoviteljica, kozmetičarka',
    bio: 'Že dvanajst let neguje obraze in najraje začne s pogovorom o vaši koži.',
    look: { bg: '#E4D5C5', hair: '#5B3E30', skin: '#E3B99C', top: '#F6F0E8', style: 'bun' },
  },
  {
    id: 'nina',
    name: 'Nina K.',
    role: 'Maserka',
    bio: 'Združuje terapevtske in sprostitvene tehnike ter hitro najde mesto, kjer se skriva napetost.',
    look: { bg: '#CDD0C1', hair: '#2F2623', skin: '#D9A988', top: '#8A917C', style: 'bob' },
  },
  {
    id: 'sara',
    name: 'Sara P.',
    role: 'Manikura, obrvi in trepalnice',
    bio: 'Natančna do zadnjega detajla, zato njene manikure zdržijo in obrvi ostanejo naravne.',
    look: { bg: '#DDBFAE', hair: '#A8714C', skin: '#EBC6AC', top: '#9C6B50', style: 'long' },
  },
]

// Izmišljena mnenja za potrebe predloge – pred objavo jih zamenjajte s pravimi.
export const reviews = [
  {
    name: 'Katja M.',
    service: 'Vlažilna nega Aura',
    text: 'Končno nekdo, ki najprej vpraša in šele potem priporoči. Koža je bila mirna in mehka še ves teden.',
  },
  {
    name: 'Tina B.',
    service: 'Terapevtska masaža hrbta',
    text: 'K Nini hodim enkrat na mesec zaradi vratu. Prostor je tih, nikamor se ne mudi in domov grem kot prerojena.',
  },
  {
    name: 'Petra L.',
    service: 'Manikura s trajnim lakom',
    text: 'Termin sem uredila kar zvečer s kavča. Sara dela natančno, lak pa je tri tedne ostal brez napake.',
  },
]

export const hours = [
  { label: 'Ponedeljek–petek', value: '8:00–20:00', days: [1, 2, 3, 4, 5] },
  { label: 'Sobota', value: '8:00–13:00', days: [6] },
  { label: 'Nedelja in prazniki', value: 'Zaprto', days: [0] },
]

// Dela prosti dnevi s stalnim datumom (MM-DD). Velikonočni ponedeljek je premičen in ni vključen.
export const holidays = [
  '01-01', '01-02', '02-08', '04-27', '05-01', '05-02',
  '06-25', '08-15', '10-31', '11-01', '12-25', '12-26',
]
