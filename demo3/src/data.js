export const company = {
  name: 'Gostilna Pri Hrastu',
  legal: 'Gostinstvo Pri Hrastu, Marko Horvat s.p.',
  address: 'Šaleška cesta 48, 3320 Velenje',
  phone: '+386 31 555 888',
  phoneHref: 'tel:+38631555888',
  email: 'info@prihrastu.si',
  registration: '5544332000',
  vat: 'SI55443322',
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Šaleška cesta 48, 3320 Velenje'),
}

export const links = [
  { href: '#malice', label: 'Tedenske malice' },
  { href: '#jedilni-list', label: 'Jedilni list' },
  { href: '#galerija', label: 'Galerija' },
  { href: '#lokacija', label: 'Lokacija' },
]

// days: 0 = nedelja, 1 = ponedeljek …
export const hours = [
  { label: 'Pon–Čet', days: [1, 2, 3, 4], open: '10:00', close: '22:00' },
  { label: 'Pet–Sob', days: [5, 6], open: '10:00', close: '23:00' },
  { label: 'Ned', days: [0], open: '11:00', close: '20:00' },
]

export const lunches = [
  {
    short: 'Pon', day: 'Ponedeljek', soup: 'Goveja juha z rezanci',
    dishes: [
      { name: 'Telečja obara z ajdovimi žganci', note: 'Počasi kuhana, s korenjem in majaronom', price: '8,50' },
      { name: 'Piščančji zrezek v smetanovi omaki', note: 'Dušen riž, sezonska solata', price: '8,90' },
      { name: 'Testenine s pečeno zelenjavo in skuto', note: 'Brez mesa', price: '7,50' },
    ],
  },
  {
    short: 'Tor', day: 'Torek', soup: 'Zelenjavna juha',
    dishes: [
      { name: 'Goveji golaž s polento', note: 'Domača koruzna polenta, kisla kumarica', price: '8,90' },
      { name: 'Polnjena paprika s pire krompirjem', note: 'V paradižnikovi omaki', price: '8,50' },
      { name: 'Rižota s sezonsko zelenjavo', note: 'Brez mesa, s staranim sirom', price: '7,50' },
    ],
  },
  {
    short: 'Sre', day: 'Sreda', soup: 'Gobova juha',
    dishes: [
      { name: 'Svinjska pečenka s praženim krompirjem', note: 'Dušeno kislo zelje, pečenkin sok', price: '9,20' },
      { name: 'Ričet s prekajenimi rebrci', note: 'Kos domačega kruha', price: '7,90' },
      { name: 'Sirovi štruklji z maslenimi drobtinami', note: 'Brez mesa, zelena solata', price: '7,90' },
    ],
  },
  {
    short: 'Čet', day: 'Četrtek', soup: 'Porova juha s krompirjem',
    dishes: [
      { name: 'Dunajski zrezek s pečenim krompirjem', note: 'Rezina limone, zelena solata', price: '9,50' },
      { name: 'Sarma s pire krompirjem', note: 'Po receptu babice Ivanke', price: '8,50' },
      { name: 'Njoki v špinačni omaki', note: 'Brez mesa, ročno svaljkani', price: '7,90' },
    ],
  },
  {
    short: 'Pet', day: 'Petek', soup: 'Paradižnikova juha z baziliko',
    dishes: [
      { name: 'Ocvrt oslič s krompirjevo solato', note: 'Domača tatarska omaka', price: '9,50' },
      { name: 'Pašta fižol s kranjsko klobaso', note: 'Kos domačega kruha', price: '7,50' },
      { name: 'Dnevna pizza iz krušne peči', note: 'Mesna ali zelenjavna, s solato', price: '8,50' },
    ],
  },
]

export const allergens = {
  G: 'gluten',
  J: 'jajca',
  M: 'mleko in laktoza',
  O: 'oreščki',
  R: 'ribe',
  GS: 'gorčično seme',
  Z: 'zelena',
  SO: 'žveplov dioksid in sulfiti',
}

export const menu = [
  {
    id: 'predjedi', label: 'Predjedi & Juhe',
    items: [
      { name: 'Hladna deska Pri Hrastu', note: 'Domača salama, zašinek, zorjen sir, zaseka in vložena zelenjava', tags: ['G', 'M', 'GS'], price: '12,90' },
      { name: 'Goveji tatar', note: 'Ročno sekan, z maslom in popečenim kruhom', tags: ['G', 'J', 'M', 'GS'], price: '14,50' },
      { name: 'Pečena bučka s kozjim sirom', note: 'Orehi, med in mlada rukola', tags: ['M', 'O'], price: '9,20' },
      { name: 'Goveja juha z domačimi rezanci', note: 'Kuhana štiri ure, z jušno zelenjavo', tags: ['G', 'J', 'Z'], price: '4,20' },
      { name: 'Gobova juha v kruhovi skledici', note: 'Jurčki in lisičke, kisla smetana', tags: ['G', 'M'], price: '6,50' },
      { name: 'Bučna kremna juha', note: 'Bučno olje in pražena semena', tags: ['M'], price: '4,80' },
    ],
  },
  {
    id: 'glavne', label: 'Glavne jedi',
    items: [
      { name: 'Hrastova plošča za dva', note: 'Goveji steak, svinjska ribica, piščanec, klobasica, pečen krompir in zelenjava z žara', tags: ['M', 'GS'], price: '38,00' },
      { name: 'Goveja lička v rdečem vinu', note: 'Krompirjev pire s hrenom, glazirano korenje', tags: ['M', 'Z', 'SO'], price: '18,90' },
      { name: 'Ramstek z žara, 250 g', note: 'Zeliščno maslo, krompirjevi krhlji', tags: ['M'], price: '23,50' },
      { name: 'Postrv po tržaško', note: 'Česen, peteršilj in blitva s krompirjem', tags: ['R'], price: '16,90' },
      { name: 'Svinjska ribica z jurčki', note: 'Smetanova omaka in kruhovi cmoki', tags: ['G', 'J', 'M'], price: '17,50' },
      { name: 'Ajdova kaša z gobami', note: 'Brez mesa, s koromačem in tolminskim sirom', tags: ['M'], price: '12,80' },
    ],
  },
  {
    id: 'pizze', label: 'Pizze iz krušne peči',
    items: [
      { name: 'Margerita', note: 'Pelati, mocarela, sveža bazilika', tags: ['G', 'M'], price: '8,90' },
      { name: 'Pri Hrastu', note: 'Pršut, jurčki, mocarela, rukola in ribani sir', tags: ['G', 'M'], price: '12,90' },
      { name: 'Klasika', note: 'Kuhan pršut, šampinjoni, mocarela, origano', tags: ['G', 'M'], price: '10,20' },
      { name: 'Savinjska', note: 'Savinjski želodec, kisla smetana, rdeča čebula', tags: ['G', 'M'], price: '12,50' },
      { name: 'Pikantna', note: 'Pikantna salama, feferoni, črne olive', tags: ['G', 'M'], price: '10,90' },
      { name: 'Vrtna', note: 'Bučke, jajčevci, paprika in češnjev paradižnik', tags: ['G', 'M'], price: '10,50' },
    ],
  },
  {
    id: 'sladice', label: 'Sladice',
    items: [
      { name: 'Prekmurska gibanica', note: 'Mak, skuta, orehi in jabolka', tags: ['G', 'J', 'M', 'O'], price: '5,50' },
      { name: 'Domači sirovi štruklji', note: 'Kuhani, z maslenimi drobtinami', tags: ['G', 'J', 'M'], price: '5,20' },
      { name: 'Jabolčni zavitek', note: 'Topel, s kepico vaniljevega sladoleda', tags: ['G', 'J', 'M'], price: '5,40' },
      { name: 'Palačinke z orehi in čokolado', note: 'Dve palačinki, po želji s smetano', tags: ['G', 'J', 'M', 'O'], price: '4,90' },
      { name: 'Čokoladni kolač s tekočo sredico', note: 'Pečemo ga sproti, 12 minut', tags: ['G', 'J', 'M'], price: '6,20' },
      { name: 'Panakota z gozdnimi sadeži', note: 'Borovnice in maline iz okolice', tags: ['M'], price: '4,80' },
    ],
  },
  {
    id: 'pijaca', label: 'Pijača',
    items: [
      { name: 'Hišno belo vino, 1 dl', note: 'Laški rizling, Štajerska', tags: ['SO'], price: '1,80' },
      { name: 'Hišno rdeče vino, 1 dl', note: 'Modra frankinja, Posavje', tags: ['SO'], price: '1,90' },
      { name: 'Točeno pivo, 0,5 l', note: 'Svetlo ali temno', tags: ['G'], price: '3,90' },
      { name: 'Domača limonada, 0,5 l', note: 'Limona, meta in med', tags: [], price: '3,50' },
      { name: 'Jabolčni sok, 0,2 l', note: 'Stisnjen na domači kmetiji', tags: [], price: '2,20' },
      { name: 'Domače žganje, 0,03 l', note: 'Slivovka, medeno ali borovničevec', tags: [], price: '2,80' },
      { name: 'Kava z mlekom', note: 'Na voljo tudi z ovsenim napitkom', tags: ['M'], price: '1,90' },
      { name: 'Zeliščni čaj', note: 'Meta, melisa in lipa z našega vrta', tags: [], price: '2,20' },
    ],
  },
]
