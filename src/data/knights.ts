import type { GalleryPhoto } from "@/components/PhotoGallery";

export type Knight = {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  /** CSS object-position for the cropped 4:5 photo, e.g. "center 10%" */
  imagePosition?: string;
  tagline?: string;
  name?: string;
  favoriteWeapon?: string;
  /** Shown as the knight's bio (Biografi) */
  description?: string;
  /** Extra photos, shown in the Galleri section */
  gallery?: GalleryPhoto[];
  /** The knight's coat of arms (vapensköld), shown on the knight's page.
   *  An image path, e.g. "/vapen/eldpil.png"; a transparent PNG works best. */
  coatOfArms?: string;
  /** Left out of the site for now: not in the roster on Om oss, not in the
   *  previous/next links, and no page. The details stay here for later. */
  hidden?: boolean;
};

export const KNIGHTS: Knight[] = [
  {
    id: "storman-ahl",
    coatOfArms: "/vapen/storman-ahl.png",
    title: "Storman Åhl",
    imageSrc: "/stormanåhl.jpg",
    imageAlt: "Storman Åhl",
    tagline: "Lorem ipsum dolor sit amet.",
    name: "Rickard Åhl",
    favoriteWeapon: "Svärd",
    gallery: [
      { src: "/web/ahl-glad.jpg", alt: "Storman Åhl sträcker upp armarna till häst" },
      { src: "/web/bjornklo-ahl.jpg", alt: "Storman Björnklo i rött och grönt skyddar sig med skölden mot Storman Åhl i svart" },
      { src: "/web/ahl2.jpg", alt: "Storman Åhl i svart rider under sin fana med ålen" },
      { src: "/web/ahl3.jpg", alt: "Storman Åhl till häst med lans och ålskölden" },
      { src: "/web/fight2.jpg", alt: "Storman Åhl och Oxen af Winagarn i svärdskamp" },
      { src: "/web/fight3.jpg", alt: "Storman Åhl och Oxen af Winagarn möts i svärdskamp framför publiken" },
      { src: "/web/bjornklo2.jpg", alt: "Storman Björnklo i rött och grönt i svärdskamp med Storman Åhl i svart" },
    ],
  },
  {
    id: "storman-björnklo",
    title: "Storman Björnklo",
    coatOfArms: "/vapen/storman-bjornklo.png",
    imageSrc: "/web/björnklo.jpg",
    imageAlt: "Storman Björnklo",
    tagline: "Ursus non timet",
    name: "Kristofer Karlsson",
    favoriteWeapon: "Svärd",
    description: "...",
    gallery: [
      { src: "/web/bjornklo-ahl.jpg", alt: "Storman Björnklo i rött och grönt skyddar sig med skölden mot Storman Åhl i svart" },
      { src: "/web/ormvrak-bjornklo.jpg", alt: "Storman Björnklo i rött och grönt i svärdskamp med Riddare Ormvråk" },
      { src: "/web/bjornklo2.jpg", alt: "Storman Björnklo i rött och grönt i svärdskamp med Storman Åhl i svart" },
    ],
  },
  {
    id: "apalle",
    coatOfArms: "/vapen/apalle.png",
    title: "Riddaren af Apalle",
    imageSrc: "/riddareapalle.jpg",
    imageAlt: "Riddaren af Apalle",
    tagline: "Lorem ipsum dolor sit amet.",
    name: "Camilla Åhl",
    favoriteWeapon: "Svärd",
    gallery: [
      { src: "/web/apalle2.jpg", alt: "Riddaren af Apalle i blått till häst med lans" },
      { src: "/web/apalle3.jpg", alt: "Riddaren af Apalle till häst med blå sköld och fana" },
      { src: "/web/apalle4.jpg", alt: "Riddaren af Apalle i ringbrynja till häst med lans" },
      { src: "/web/apalle5.jpg", alt: "Riddaren af Apalle galopperar förbi publiken i blått" },
      { src: "/web/apalle6.jpg", alt: "Riddaren af Apalle till häst i blått med en röd fana bakom sig" },
      { src: "/web/apalle7.jpg", alt: "Riddaren af Apalle galopperar med lans" },
      { src: "/web/apalle8.jpg", alt: "Riddaren af Apalle rider med fälld lans längs barriären" },
      { src: "/web/apalle9.jpg", alt: "Riddaren af Apalle till häst vid tornerspelsbanan" },
      { src: "/web/deonda5.jpg", alt: "Riddaren af Apalle, Riddare Ormhuvud och Riddare Silverkors till häst på tornerspelsbanan" },
      { src: "/web/deonda6.jpg", alt: "Riddare till häst under röda fanor på tornerspelsbanan" },
      { src: "/web/deonda7.jpg", alt: "Riddarna rider in framför slottet" },
    ],
  },
  {
    id: "korp-enoga",
    coatOfArms: "/vapen/korp-enoga.png",
    title: "Riddare Korp Enöga",
    imageSrc: "/korpenöga.jpeg",
    imageAlt: "Korp Enöga",
    tagline: "Ett öga räcker – resten är överkurs!",
    name: "Susanne Henriksson",
    favoriteWeapon: "Svärd",
    gallery: [
      { src: "/web/korpenoga2.jpg", alt: "Riddare Korp Enöga till häst med lans och sköld" },
      { src: "/web/korpenoga3.jpg", alt: "Riddare Korp Enöga till häst i dammet" },
      { src: "/web/korpenoga-wenngarn.jpg", alt: "Riddare Korp Enöga rider på tornerspelsbanan" },
      { src: "/web/korpenoga4.jpg", alt: "Porträtt av Riddare Korp Enöga i harnesk med ögonlapp" },
    ],
  },
  {
    id: "lejonet-fran-norden",
    coatOfArms: "/vapen/lejonet-fran-norden.png",
    title: "Lejonet från Norden",
    imageSrc: "/lejonetfrånnorden.jpg",
    imageAlt: "Lejonet Från Norden",
    tagline: "Lorem ipsum dolor sit amet.",
    name: "Kim Andersen",
    favoriteWeapon: "Svärd",
    gallery: [
      { src: "/web/degoda3.jpg", alt: "Riddare Eldpil och Lejonet från Norden till häst med gröna fanor" },
      { src: "/web/degoda4.jpg", alt: "Riddare Eldpil och Lejonet från Norden rider sida vid sida" },
      { src: "/web/lejonet5.jpg", alt: "Lejonet från Norden till häst med sköld med guldlejon" },
      { src: "/web/lejonet1.jpg", alt: "Lejonet från Norden rider längs barriären, hästen klädd i blått och guld" },
      { src: "/web/lejonet2.jpg", alt: "Lejonet från Norden galopperar med lans" },
      { src: "/web/lejonet3.jpg", alt: "Lejonet från Norden rider an med fälld lans" },
      { src: "/web/lejonet4.jpg", alt: "Lejonet från Norden i hjälm galopperar mot publiken" },
      { src: "/web/lejonet-fana.jpg", alt: "Lejonet från Norden till häst med fana på tornerspelsbanan" },
      { src: "/web/lejonet-skold.jpg", alt: "Lejonet från Norden i hjälm med skölden med guldlejonet" },
      { src: "/web/lejonet6.jpg", alt: "Lejonet från Norden rider längs barriären med lans" },
      { src: "/web/lejonet7.jpg", alt: "Lejonet från Norden till häst, hästen klädd i blått och guld" },
    ],
  },
  {
    id: "riddare-ormvrak",
    coatOfArms: "/vapen/riddare-ormvrak.png",
    title: "Riddare Ormvråk",
    imageSrc: "/web/ormvråk.jpg",
    imageAlt: "Riddare Ormvråk",
    tagline: "Den där är min!",
    name: "Robin Bleckert",
    favoriteWeapon: "Stekpanna",
    description:
      "Riddare Ormvråk är en krigare som lever för ära, beröm och utmaningar. Med stolthet i sitt hjärta och mod i sitt bröst söker han inte den enkla vägen, utan den väg som prövar hans styrka, skicklighet och karaktär. För honom är varje strid en chans att bevisa sitt värde, varje motståndare en möjlighet att vinna respekt och varje utmaning ett steg närmare odödlig ära.",
    gallery: [
      { src: "/web/ormvråk-vin.jpg", alt: "Riddare Ormvråk höjer en bägare" },
      { src: "/web/ormvrak2.jpg", alt: "Riddare Ormvråk går över tornerspelsbanan med svärd" },
      { src: "/web/ormvrak3.jpg", alt: "Riddare Ormvråk i harnesk med yxa och svärd" },
      { src: "/web/ormvrak4.jpg", alt: "Riddare Ormvråk med svärd vid barriären" },
      { src: "/web/ormvrak-spjutet.jpg", alt: "Riddare Ormvråk på väg ut på banan framför slottet" },
      { src: "/web/ormvrak-ignis.jpg", alt: "Riddare Ormvråk i harnesk tittar ut över banan" },
      { src: "/web/deonda3.jpg", alt: "Riddare Ormvråk bland riddarna på banan framför slottet" },
      { src: "/web/fight5.jpg", alt: "Riddare Ormvråk och Vikingen Tjodrik i svärdskamp" },
      { src: "/web/fight6.jpg", alt: "Riddare Ormvråk korsar svärd med Vikingen Tjodrik" },
      { src: "/web/fight7.jpg", alt: "Riddare Ormvråk och Vikingen Tjodrik i svärdskamp framför publiken" },
      { src: "/web/fight8.jpg", alt: "Riddare Ormvråk och Vikingen Tjodrik i närkamp med svärd" },
      { src: "/web/fight9.jpg", alt: "Vikingen Tjodrik pressar ner Riddare Ormvråk på knä" },
      { src: "/web/ormvrak5.jpg", alt: "Riddare Ormvråk med svärd vid barriären" },
      { src: "/web/ormvrak-bjornklo.jpg", alt: "Storman Björnklo i rött och grönt i svärdskamp med Riddare Ormvråk" },
    ],
  },
  {
    id: "riddare-tre-ax",
    coatOfArms: "/vapen/riddare-tre-ax.png",
    title: "Riddare Tre Ax",
    imageSrc: "/Tre-ax.jpg",
    imageAlt: "Riddare Tre Ax",
    tagline: "Tue Recht, Fürchte Niemand",
    name: "Liselotte Neumann",
    favoriteWeapon: "Pil och Båge",
    description:
      "Riddaren av Tre Ax leds av ett hjärta lika gyllene som de böljande vetefält hon stammar från. Buren av dundrande hovar håller hon fanan högt och bågen spänd för att fördriva orättvisan från jordens yta.",
    gallery: [
      { src: "/web/treax2.jpg", alt: "Riddare Tre Ax i blått rider längs tornerspelsbanan" },
      { src: "/web/treax3.jpg", alt: "Riddare Tre Ax galopperar längs barriären, hästen klädd i blått" },
      { src: "/web/degoda.jpg", alt: "Riddare Tre Ax till häst i blått och gult under fanorna" },
    ],
  },
  {
    id: "riddare-wilhelm-malte",
    coatOfArms: "/vapen/riddare-wilhelm-malte.png",
    title: "Riddare Wilhelm Malte",
    imageSrc: "/wilhelmmalte.jpg",
    imageAlt: "Riddare Wilhelm Malte",
    tagline: "Fidelis Patrie et Equo meo",
    name: "Peter Ekendahl",
    favoriteWeapon: "Spjut",
    description:
      "Denna riddare, med förflutet söderut, strider mer än gärna! Han är Bardhes hemlighetsfulle riddare som inte väjer för några utmanningar. Publikens jubel ger honom och hästen vingar!",
    gallery: [
      { src: "/web/malte2.jpg", alt: "Riddare Wilhelm Malte i rött till häst bland träden" },
      { src: "/web/Ringar-384x216-2-scaled.jpg", alt: "Riddare Wilhelm Malte rider mot ringarna" },
      { src: "/web/Svard-384x216-2.jpg", alt: "Riddare Wilhelm Malte rider med svärd på tornerspelsbanan" },
      { src: "/web/malte-hjalm.jpg", alt: "Riddare Wilhelm Maltes hjälm med gult och rött hjälmtäcke" },
      { src: "/web/malte3.jpg", alt: "Riddare Wilhelm Malte i rött och gult till häst under röda fanor" },
      { src: "/web/malte4.jpg", alt: "Riddare Wilhelm Malte i hjälm med plym rider med lans" },
    ],
  },
  {
    id: "riddare-westra-aros",
    coatOfArms: "/vapen/riddare-westra-aros.png",
    title: "Riddaren från Westra Aros",
    imageSrc: "/web/westraaros.jpg",
    imageAlt: "Riddaren från Westra Aros",
    tagline: "Full kraft – hela vägen!",
    name: "Christina Svensson",
    favoriteWeapon: "Svärd",
    description:
      "Från Wästra Aros rider hon fram – alltid med full kraft och utan att spara en gnista till vägen hem!",
  },
  {
    id: "oxen-af-winagarn",
    coatOfArms: "/vapen/oxen-af-winagarn.png",
    title: "Oxen af Winagarn",
    imageSrc: "/oxenafwinagarn.jpg",
    imageAlt: "Oxen af Winagarn",
    imagePosition: "center 10%",
    tagline: "Ubi Taurus stat, nemo transibit",
    name: "Joakim Hjelmér",
    favoriteWeapon: "Spjut",
    description:
      "Oxen rider för sitt lags ära. Han drivs av envishet, och passion. Där Oxen står kommer ingen förbi.",
    gallery: [
      { src: "/web/oxen2.jpg", alt: "Oxen af Winagarn till fots med lans" },
      { src: "/web/oxen-fana.jpg", alt: "Oxen af Winagarn med fana bland publiken" },
      { src: "/web/oxen3.jpg", alt: "Oxen af Winagarn går över banan med fanan" },
      { src: "/web/fight2.jpg", alt: "Storman Åhl och Oxen af Winagarn i svärdskamp" },
      { src: "/web/fight3.jpg", alt: "Storman Åhl och Oxen af Winagarn möts i svärdskamp framför publiken" },
    ],
  },
  {
    id: "orm-huvud",
    title: "Riddare Ormhuvud",
    imageSrc: "/web/Ormhuvud.jpg",
    imageAlt: "Riddare Ormhuvud",
    tagline: "...",
    name: "...",
    favoriteWeapon: "...",
    description: "...",
    gallery: [
      { src: "/web/ormhuvud2.jpg", alt: "Riddare Ormhuvud i rött rider framför slottet" },
      { src: "/web/ormhuvud3.jpg", alt: "Riddare Ormhuvud galopperar med höjt svärd" },
      { src: "/web/deonda5.jpg", alt: "Riddaren af Apalle, Riddare Ormhuvud och Riddare Silverkors till häst på tornerspelsbanan" },
      { src: "/web/deonda6.jpg", alt: "Riddare till häst under röda fanor på tornerspelsbanan" },
      { src: "/web/deonda7.jpg", alt: "Riddarna rider in framför slottet" },
    ],
  },
  {
    id: "silver-kors",
    hidden: true,
    title: "Riddare Silverkors",
    imageSrc: "/web/silverkors4.jpg",
    imageAlt: "Riddare Silverkors",
    tagline: "...",
    name: "...",
    favoriteWeapon: "...",
    description: "...",
    gallery: [
      { src: "/web/deonda5.jpg", alt: "Riddaren af Apalle, Riddare Ormhuvud och Riddare Silverkors till häst på tornerspelsbanan" },
      { src: "/web/deonda6.jpg", alt: "Riddare till häst under röda fanor på tornerspelsbanan" },
      { src: "/web/deonda7.jpg", alt: "Riddarna rider in framför slottet" },
    ],
  },
  {
    id: "järn-ladyn",
    coatOfArms: "/vapen/jarn-ladyn.png",
    title: "Järn Ladyn",
    imageSrc: "/järnladyn.jpeg",
    imageAlt: "Järn Ladyn",
    tagline: "Digna sit nomine",
    name: "Chris Robertsdotter",
    favoriteWeapon: "Svärd",
    description:
      "Från Helvetia har Järnladyn, la dame de fer, långväga rest. Mot och med Savoyarder har hon kämpat men rider och strider nu tillsammans med Bardhes alla ärofulla riddare.",
    gallery: [
      { src: "/web/jarnladyn4.jpg", alt: "Järn Ladyn i svart och guld till häst med svärdet höjt" },
      { src: "/web/jarnladyn3.jpg", alt: "Järn Ladyn galopperar med höjd lans framför publiken" },
      { src: "/web/jarnladyn2.jpg", alt: "Järn Ladyn i rustning höjer en klubba till häst i regnet" },
      { src: "/web/jarnladyn6.jpg", alt: "Järn Ladyn rider i galopp på den regnvåta banan" },
      { src: "/web/jarnladyn1.jpg", alt: "Järn Ladyn i svart och guld rider med lans i regnet" },
      { src: "/web/jarnladyn5.jpg", alt: "Järn Ladyn håller lansen högt till häst i regnet" },
      { src: "/web/jarnladyn7.jpg", alt: "Riddare och fotfolk med fanor i ett intåg" },
    ],
  },
  {
    id: "uv-ad-astra",
    title: "Riddare Uv Ad Astra",
    imageSrc: "/uvadastra.jpg",
    imageAlt: "Riddare Uv Ad Astra",
    tagline: "Astra omnia vident",
    name: "Erica Ellestrand",
    favoriteWeapon: "Svärd",
    description:
      "En mer skarpsynt väktare än Riddare Uv ad Astra står ej att finna under stjärnornas valv. Hennes blick når bortom horisonter och dimridåer. Med allseende ögon vakar hon över världen, och i hennes väsen förenas himlens visdom med riddarens ädla mod. Med järnvilja och kallt mod rider hon  – denna ädla väktare – tillsammans med huset Bardhes alla ärofulla tiddare.",
    gallery: [
      { src: "/web/uvadastra2.jpg", alt: "Riddare Uv ad Astra i grönt till häst" },
    ],
  },
  {
    id: "riddare-gryningsspjut",
    coatOfArms: "/vapen/riddare-gryningsspjut.png",
    title: "Riddare Gryningsspjut",
    imageSrc: "/web/gryningsspjut.jpg",
    imageAlt: "Riddare Gryningsspjut",
    tagline: "Sine honore, sine misericordia",
    name: "Buster Odlander",
    favoriteWeapon: "Spjut",
    description:
      "Med gryningen kommer ljuset, men också den ondska som är Riddare Gryningsspjut. Bäva, ni som möter hans gyllene spjut, ty han tvekar inte att sätta det i ryggen på såväl vän som fiende. Ingen strid är honom för svår, inget svek honom för lågt. Heder är de svagas tröst – seger är den starkes rätt.",
    gallery: [
      { src: "/web/gryningsspjut2.jpg", alt: "Riddare Gryningsspjut till häst med sköld" },
      { src: "/web/gryningsspjut3.jpg", alt: "Riddare Gryningsspjuts hjälm med plym" },
      { src: "/web/gryningsspjut4.jpg", alt: "Riddare Gryningsspjut till häst med höjt svärd" },
    ],
  },
  {
    id: "riddare-eldpil",
    title: "Riddare Eldpil",
    imageSrc: "/web/eldpil.jpg",
    imageAlt: "Riddare Eldpil till häst med en grön fana",
    tagline: "Ignis vincit omnia",
    name: "Matilda Ejdefjäll",
    favoriteWeapon: "Spjut",
    description:
      "Hon är elden som varken kan tämjas eller släckas – snabb som en pil och orädd inför varje prövning rider Riddare Eldpil ut i strid. Envis och okuvlig träffar hon alltid sitt mål. När hon rider med Bardhes ärofulla riddare tänds modet hos de sina och en brinnande fruktan hos hennes motståndare.",
    gallery: [
      { src: "/web/eldpilen.jpg", alt: "Riddare Eldpil i grönt rider med lans på en skäckig häst" },
      { src: "/web/eldpilen2.jpg", alt: "Riddare Eldpil till häst framför publiken" },
      { src: "/web/eldpilen3.jpg", alt: "Riddare Eldpil i tunnhjälm galopperar med fälld lans" },
      { src: "/web/degoda3.jpg", alt: "Riddare Eldpil och Lejonet från Norden till häst med gröna fanor" },
      { src: "/web/degoda4.jpg", alt: "Riddare Eldpil och Lejonet från Norden rider sida vid sida" },
      { src: "/web/eldpil-portratt.jpg", alt: "Riddare Eldpil i ringbrynja och grön vapenrock med lans" },
    ],
  },
  {
    id: "riddare-stormgrip",
    title: "Riddare Stormgrip",
    imageSrc: "/web/stormgrip2.jpg",
    imageAlt: "Riddare Stormgrip i rustning rider med lans",
    imagePosition: "center 25%",
    gallery: [
      { src: "/web/stormgrip.jpg", alt: "Riddare Stormgrip rider förbi publiken, hästen klädd i grönt med en vit grip" },
      { src: "/web/stormgrip3.jpg", alt: "Riddare Stormgrip höjer yxan till häst" },
      { src: "/web/stormgrip4.jpg", alt: "Riddare Stormgrip i ringbrynja sträcker ut armen till häst" },
      { src: "/web/stormgrip5.jpg", alt: "Riddare Stormgrip rider med lansen mot ringen" },
    ],
  },
  {
    id: "vikingen-tjodrik",
    title: "Vikingen Tjodrik",
    imageSrc: "/web/tjodrik.jpg",
    imageAlt: "Vikingen Tjodrik i ringbrynja med svärd",
    imagePosition: "center top",
    gallery: [
      { src: "/web/fight5.jpg", alt: "Riddare Ormvråk och Vikingen Tjodrik i svärdskamp" },
      { src: "/web/fight6.jpg", alt: "Riddare Ormvråk korsar svärd med Vikingen Tjodrik" },
      { src: "/web/fight7.jpg", alt: "Riddare Ormvråk och Vikingen Tjodrik i svärdskamp framför publiken" },
      { src: "/web/fight8.jpg", alt: "Riddare Ormvråk och Vikingen Tjodrik i närkamp med svärd" },
      { src: "/web/fight9.jpg", alt: "Vikingen Tjodrik pressar ner Riddare Ormvråk på knä" },
    ],
  },
];

/** The knights shown on the site, in roster order (hidden ones left out) */
export const ROSTER: Knight[] = KNIGHTS.filter((k) => !k.hidden);

export function getKnightById(id: string): Knight | undefined {
  return ROSTER.find((k) => k.id === id);
}
