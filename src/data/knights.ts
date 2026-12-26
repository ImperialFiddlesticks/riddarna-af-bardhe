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
};

export const KNIGHTS: Knight[] = [
  {
    id: "storman-ahl",
    title: "Storman Åhl",
    imageSrc: "/stormanåhl.jpg",
    imageAlt: "Storman Åhl",
    tagline: "Lorem ipsum dolor sit amet.",
    name: "Rickard Åhl",
    favoriteWeapon: "Svärd",
  },
  {
    id: "storman-björnklo",
    title: "Storman Björnklo",
    imageSrc: "/web/björnklo.jpg",
    imageAlt: "Storman Björnklo",
    tagline: "...",
    name: "...",
    favoriteWeapon: "...",
    description: "...",
  },
  {
    id: "apalle",
    title: "Riddaren af Apalle",
    imageSrc: "/riddareapalle.jpg",
    imageAlt: "Riddaren af Apalle",
    tagline: "Lorem ipsum dolor sit amet.",
    name: "Camilla Åhl",
    favoriteWeapon: "Svärd",
  },
  {
    id: "korp-enoga",
    title: "Riddare Korp Enöga",
    imageSrc: "/korpenöga.jpeg",
    imageAlt: "Korp Enöga",
    tagline: "Ett öga räcker – resten är överkurs!",
    name: "Susanne Henriksson",
    favoriteWeapon: "Svärd",
  },
  {
    id: "lejonet-fran-norden",
    title: "Lejonet från Norden",
    imageSrc: "/lejonetfrånnorden.jpg",
    imageAlt: "Lejonet Från Norden",
    tagline: "Lorem ipsum dolor sit amet.",
    name: "Kim Andersen",
    favoriteWeapon: "Svärd",
  },
  {
    id: "riddare-ormvrak",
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
    ],
  },
  {
    id: "riddare-tre-ax",
    title: "Riddare Tre Ax",
    imageSrc: "/Tre-ax.jpg",
    imageAlt: "Riddare Tre Ax",
    tagline: "Tue Recht, Fürchte Niemand",
    name: "Liselotte Neumann",
    favoriteWeapon: "Pil och Båge",
    description:
      "Riddaren av Tre Ax leds av ett hjärta lika gyllene som de böljande vetefält hon stammar från. Buren av dundrande hovar håller hon fanan högt och bågen spänd för att fördriva orättvisan från jordens yta.",
  },
  {
    id: "riddare-wilhelm-malte",
    title: "Riddare Wilhelm Malte",
    imageSrc: "/wilhelmmalte.jpg",
    imageAlt: "Riddare Wilhelm Malte",
    tagline: "Fidelis Patrie et Equo meo",
    name: "Peter Ekendahl",
    favoriteWeapon: "Spjut",
    description:
      "Denna riddare, med förflutet söderut, strider mer än gärna! Han är Bardhes hemlighetsfulle riddare som inte väjer för några utmanningar. Publikens jubel ger honom och hästen vingar!",
  },
  {
    id: "riddare-westra-aros",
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
    title: "Oxen af Winagarn",
    imageSrc: "/oxenafwinagarn.jpg",
    imageAlt: "Oxen af Winagarn",
    imagePosition: "center 10%",
    tagline: "Ubi Taurus stat, nemo transibit",
    name: "Joakim Hjelmér",
    favoriteWeapon: "Spjut",
    description:
      "Oxen rider för sitt lags ära. Han drivs av envishet, och passion. Där Oxen står kommer ingen förbi.",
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
  },
  {
    id: "silver-kors",
    title: "Riddare Silverkors",
    imageSrc: "/web/silverkors4.jpg",
    imageAlt: "Riddare Silverkors",
    tagline: "...",
    name: "...",
    favoriteWeapon: "...",
    description: "...",
  },
  {
    id: "järn-ladyn",
    title: "Riddare Järn Ladyn",
    imageSrc: "/järnladyn.jpeg",
    imageAlt: "Riddare Järn Ladyn",
    tagline: "Digna sit nomine",
    name: "Chris Robertsdotter",
    favoriteWeapon: "Svärd",
    description:
      "Från Helvetia har Järnladyn, la dame de fer, långväga rest. Mot och med Savoyarder har hon kämpat men rider och strider nu tillsammans med Bardhes alla ärofulla riddare.",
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
  },
  {
    id: "riddare-gryningsspjut",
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
    ],
  },
];

export function getKnightById(id: string): Knight | undefined {
  return KNIGHTS.find((k) => k.id === id);
}
