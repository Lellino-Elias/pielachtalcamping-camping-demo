import type { CampsiteConfig } from "../types";

const IMG = "/campsites/pielachtalcamping";

const pielachtalcamping: CampsiteConfig = {
  name: "Pielachtal Camping",
  shortName: "Pielachtal",
  slug: "pielachtalcamping",
  ort: "Hofstetten-Grünau",
  region: "Niederösterreich",
  brandKind: "Camping",
  see: "Badeteich",
  regionLong: "Mostviertel · Pielachtal · Niederösterreich",

  heroVariant: "center",

  claim: "Campingurlaub am Teichufer im Mostviertel",
  claimEmphasis: "am Teichufer",
  emailDetail: "euer kleiner Badeteich mit eigenem Sandstrand",
  intro:
    "Pielachtal Camping liegt in einer kleinen Teichlandschaft im Mostviertel — überschaubar, naturnah und ganz ohne Dauercamper. Großzügige Plätze am Wasser, ein feiner Sandstrand und kurze Wege machen das Ankommen leicht.",

  logo: { src: `${IMG}/logo-f5a5e303e6.png`, alt: "Logo Pielachtal Camping" },

  statement: {
    text: "Bei uns beginnt der Badeteich nur wenige Schritte hinter deinem Vorzelt.",
    emphasis: "wenige Schritte",
  },

  pillars: [
    {
      title: "Stellplätze am Teichufer",
      text: "28 großzügige Parzellen liegen in erster und zweiter Reihe direkt am Wasser — 70 bis 100 m² groß.",
      image: { src: `${IMG}/gallery-6dceccae9c.webp`, alt: "Stellplatz am Teichufer des Pielachtal Camping" },
    },
    {
      title: "Baden im eigenen Teich",
      text: "Ein kleiner Sandstrand und die Bademöglichkeit liegen direkt am Platz — Abkühlung ohne lange Anfahrt.",
      image: { src: `${IMG}/activity-84e64ae4d4.webp`, alt: "Stellplätze und Sandstrand am Badeteich des Pielachtal Camping" },
    },
    {
      title: "Eigener Hundebereich",
      text: "Acht Plätze beim großen Teich sind für Gäste mit Hund reserviert — dort darf der Vierbeiner ins Wasser.",
      image: { src: `${IMG}/gallery-63b9134691.webp`, alt: "Hund am Steg des Pielachtal Camping" },
    },
  ],

  usps: [
    "Plätze direkt am Wasser",
    "Eigener Sandstrand",
    "Hundebereich am Teich",
    "Top Sanitär & Familienbad",
    "Brötchenservice am Platz",
    "Keine Dauercamper",
  ],

  trust: {
    heading: "Ein Geheimtipp im Dirndltal",
    headingEmphasis: "Geheimtipp",
    intro:
      "Klein, persönlich und mitten in der Natur: Daniel Wurzenberger führt den Platz selbst, hält die Parzellen gepflegt und sorgt dafür, dass es überschaubar und ruhig bleibt — abseits vom Massentourismus.",
  },

  awards: [
    { label: "Camping-Star Publikumspreis 2025 — Bronze" },
    { label: "ADAC Klassifikation 2026", image: { src: `${IMG}/award-b42152abaf.png`, alt: "ADAC Klassifikation 2026" } },
    { label: "Top Camping Plätze 2025 — beyondcamping", image: { src: `${IMG}/award-08aa819e83.png`, alt: "beyondcamping Top Camping Plätze 2025" } },
  ],

  saison: { von: "April", bis: "September" },

  hero: {
    aerial: { src: `${IMG}/gallery-730683c111.webp`, alt: "Luftaufnahme des Pielachtal Camping — Badeteich mit Sandstrand, Stellplätze und die sanften Hügel des Mostviertels" },
  },

  breather: {
    image: { src: `${IMG}/gallery-857b4c32ad.webp`, alt: "Badeteich des Pielachtal Camping mit den strohgedeckten Schlafhütten und dem Holzsteg am Teichufer" },
    line: "Stille Wasserflächen, dahinter die sanften Hügel des Mostviertels.",
  },

  camping: {
    heading: "Dein Platz an der Teichlandschaft",
    intro:
      "Vom Stellplatz ans Wasser sind es nur wenige Schritte. Dazu moderne Sanitäranlagen, Brötchenservice und ein Kühlschrank mit regionalen Produkten vom Hof.",
    features: [
      {
        title: "Mitten in der Teichlandschaft",
        text: "Das rund 40.000 m² große Areal liegt eingebettet zwischen den Teichen und den sanften Hügeln des Mostviertels.",
        image: { src: `${IMG}/gallery-a29fdc9521.webp`, alt: "Das Pielachtal Camping aus der Luft — eingebettet in Teiche und die sanften Hügel des Mostviertels" },
      },
      {
        title: "Schlafhütten Zur Birke",
        text: "Zwei strohgedeckte Schlafhütten auf der Zeltwiese — gemütlich für zwei Erwachsene und ein Kind.",
        image: { src: `${IMG}/gallery-15d50f1796.webp`, alt: "Die strohgedeckten Schlafhütten Zur Birke am Teichufer des Pielachtal Camping" },
      },
      {
        title: "Klein und überschaubar",
        text: "Nur wenige Stellplätze, keine Dauercamper und eine zentrale Lage nah an Wien und Linz.",
        image: { src: `${IMG}/gallery-29b9a8354c.webp`, alt: "Pielachtal Camping mit Rezeption und Stellplätzen am Teich" },
      },
    ],
  },

  anreise: {
    heading: "Anreise ins Pielachtal",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die A1 bis St. Pölten, dann auf der B39 ins Pielachtal nach Hofstetten-Grünau — rund 15 Minuten ab St. Pölten.",
      },
      {
        title: "Mit der Bahn",
        text: "Mit der Mariazellerbahn ab St. Pölten bis Hofstetten-Grünau; der Bahnhof liegt nur wenige Minuten vom Platz entfernt.",
      },
      {
        title: "Mit dem Rad",
        text: "Der Pielachtal-Radweg führt direkt am Platz vorbei — ideal für die Anreise mit dem Bike.",
      },
    ],
  },

  galerie: {
    heading: "Eindrücke vom Platz",
    headingEmphasis: "Platz",
    intro: "Ein paar Aufnahmen vom Pielachtal Camping und seiner Teichlandschaft.",
    tag: "April bis September",
    images: [],
  },

  booking: {
    heading: "Sichere dir deinen Platz am Teich",
    headingEmphasis: "am Teich",
    intro:
      "Sag uns Zeitraum und Personenzahl — wir melden uns persönlich mit deiner Verfügbarkeit. Buchbar ab zwei Nächten, kurzfristige Einzelnächte per E-Mail.",
    pricesArePlaceholder: false,
    priceNote:
      "Richtwerte: ab-Preise Nebensaison 2026 inkl. 2 Personen · zzgl. NÖ Nächtigungstaxe € 2,60 (ab 15 J.) · Schlafhütte zzgl. € 15 Servicepauschale.",
    highlight: { title: "Direkt am Wasser", text: "Vom Stellplatz zum Teichufer sind es nur wenige Schritte." },
    categories: [
      { id: "stellplatz", label: "Stellplatz am Teich", perNight: 32, perExtraGuest: 9.5 },
      { id: "zelt", label: "Zeltwiese", perNight: 27, perExtraGuest: 9.5 },
      { id: "schlafhuette", label: "Schlafhütte Zur Birke", perNight: 53, perExtraGuest: 9.5 },
    ],
  },

  kontakt: {
    tel: "+43 680 1158560",
    telHref: "tel:+436801158560",
    mail: "urlaub@pielachtalcamping.at",
    adresse: "Mariazeller Straße 23c · 3202 Hofstetten-Grünau · Niederösterreich",
    coords: { lat: 48.0841935, lng: 15.4958886 },
  },

  languages: ["DE"],

  nav: [
    { label: "Der Platz", href: "#camping" },
    { label: "Anreise", href: "#anreise" },
    { label: "Preise", href: "#booking" },
  ],
};

export default pielachtalcamping;
