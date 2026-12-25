// Vsa vsebina, ki se menja od stranke do stranke, je zbrana tukaj.
import { Bath, Droplets, Heater, Wrench, Zap } from 'lucide-react'

export const company = {
  name: 'Inštalacije Kovač s.p.',
  legalName: 'Inštalacije Kovač, Janez Kovač s.p.',
  logo: 'KOVAČ',
  phone: '+386 41 123 456',
  phoneShort: '041 123 456',
  phoneHref: 'tel:+38641123456',
  email: 'info@instalacije-kovac.si',
  address: 'Šaleška cesta 12, 3320 Velenje',
  registrationNo: '1234567000',
  taxNo: 'SI12345678',
}

export const navLinks = [
  { label: 'Storitve', href: '#storitve' },
  { label: 'Pred/Po', href: '#pred-po' },
  { label: 'Območje', href: '#obmocje' },
  { label: 'Mnenja', href: '#mnenja' },
]

export const services = [
  {
    icon: Droplets,
    title: 'Vodovodne inštalacije',
    text: 'Napeljava in menjava vodovodnih in odtočnih cevi, priklop bojlerjev, pip in gospodinjskih aparatov.',
  },
  {
    icon: Heater,
    title: 'Ogrevanje in toplotne črpalke',
    text: 'Vgradnja toplotnih črpalk, talno gretje, menjava radiatorjev in redni servis kotlovnic.',
  },
  {
    icon: Zap,
    title: 'Elektroinštalacije',
    text: 'Nova napeljava, menjava elektro omaric, dodatne vtičnice, razsvetljava in polnilnice za električna vozila.',
  },
  {
    icon: Wrench,
    title: 'Nujna popravila in odmašitve',
    text: 'Počena cev, zamašen odtok ali izpad ogrevanja? Pokličite in povedali vam bomo, kdaj smo lahko pri vas.',
    urgent: true,
  },
  {
    icon: Bath,
    title: 'Kopalniške prenove na ključ',
    text: 'Od rušenja starih ploščic do montaže zadnje pipe. Vodovod, elektriko in keramiko uskladimo mi, vi imate en sam kontakt.',
  },
]

export const projects = [
  {
    id: 'kotlovnica',
    title: 'Prenova kotlovnice',
    place: 'Šoštanj',
    text: 'Star kotel na olje smo zamenjali s toplotno črpalko in hranilnikom tople vode.',
  },
  {
    id: 'kopalnica',
    title: 'Nova kopalnica',
    place: 'Velenje',
    text: 'Namesto kadi prostoren tuš brez praga.',
  },
  {
    id: 'omarica',
    title: 'Menjava elektro omarice',
    place: 'Žalec',
    text: 'Namesto starih varovalk so zdaj vgrajeni označeni avtomatski odklopniki.',
  },
]

export const stats = [
  { value: 12, suffix: '+', label: 'let izkušenj' },
  { value: 240, suffix: '+', label: 'zadovoljnih strank' },
  { value: 24, suffix: ' h', label: 'odzivni čas' },
]

export const steps = [
  {
    title: 'Pošljete opis ali sliko',
    text: 'Izpolnite kratek obrazec ali nas pokličete. Fotografija nam pomaga, da težavo hitreje ocenimo.',
  },
  {
    title: 'Ogled in fiksna ponudba',
    text: 'Pridemo na ogled, preverimo stanje in pripravimo pisno ponudbo. Cena je znana pred začetkom del.',
  },
  {
    title: 'Hitra in čista izvedba',
    text: 'Delo opravimo v dogovorjenem roku, zaščitimo prostor in za seboj pospravimo.',
  },
]

export const testimonials = [
  {
    name: 'Marko P.',
    place: 'Velenje',
    service: 'Popravilo počene cevi',
    text: 'V soboto zjutraj nam je v kleti počila cev. Poklical sem ob osmih, še pred kosilom je bilo vse popravljeno. Račun je bil točno tak, kot smo se dogovorili.',
  },
  {
    name: 'Ana K.',
    place: 'Žalec',
    service: 'Prenova kopalnice',
    text: 'Bala sem se, da se bo prenova kopalnice vlekla v nedogled, pa so končali dan prej. Vsak večer so za sabo pospravili, kar mi je z dvema majhnima otrokoma ogromno pomenilo.',
  },
  {
    name: 'Tomaž R.',
    place: 'Šoštanj',
    service: 'Vgradnja toplotne črpalke',
    text: 'Zamenjali so nam star kotel na olje s toplotno črpalko. Vse so mi razložili po domače, uredili tudi elektriko in po prvem mesecu sami poklicali, ali dela, kot mora.',
  },
]

// x/y: položaj na shematskem zemljevidu, izračunan iz dejanskih koordinat.
export const areas = [
  { name: 'Velenje', post: '3320', x: 114, y: 223, dx: 14, dy: 6, anchor: 'start', home: true },
  { name: 'Šoštanj', post: '3325', x: 60, y: 201, dx: -11, dy: 6, anchor: 'end' },
  { name: 'Žalec', post: '3310', x: 156, y: 355, dx: -14, dy: 6, anchor: 'end' },
  { name: 'Celje', post: '3000', x: 235, y: 380, dx: 14, dy: 6, anchor: 'start' },
  { name: 'Slovenj Gradec', post: '2380', x: 86, y: 45, dx: 14, dy: 6, anchor: 'start' },
]
