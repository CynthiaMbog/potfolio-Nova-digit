// Tout le contenu du site se modifie ici. Un champ vide n'est jamais affiché.
const AGENCE = {
  whatsapp: "32472974766", email: "mbog.cynthiaashley@esprit.tn",
  linkedin: "", facebook: "",
  formEndpoint: "" // ex. https://formspree.io/f/xxxx ; vide = envoi par e-mail
};
// category : facebook | linkedin | graphisme | video | site. published:false = masqué.
const social = (id, client, extra) => ({ id, client, title: client, category: "facebook",
  role: "Création de la page et des contenus publiés", published: true, ...extra });
const PROJETS = [
  { id: "stylemec", published: true, category: "site", title: "StyleMec, boutique en ligne",
    client: "StyleMec", sector: "Modéliste sur mesure, Bruxelles",
    description: "Site vitrine et catalogue avec commande par WhatsApp.",
    context: "Présenter les créations et recevoir les demandes, sans paiement en ligne dans cette première version.",
    services: ["Accueil", "Boutique et fiches produits", "Sur mesure", "À propos", "Contact"],
    tools: ["Next.js", "TypeScript", "Tailwind CSS"], role: "",
    githubUrl: "https://github.com/CynthiaMbog/Boutique-en-ligne-style-mec", projectUrl: "" },
  social("sal-stays", "SAL Stays", { socialPageUrl: "https://www.tiktok.com/@salstays", linkLabel: "Voir le compte TikTok" }),
  social("safad", "SAFAD Transit SARL"),
  social("ml-residence", "ML Residence"),
  // Modèle complet à copier :
  { id: "modele", published: false, category: "linkedin", title: "", client: "", sector: "", description: "",
    context: "", objectives: "", role: "", services: [], tools: [], date: "", coverImage: "", gallery: [],
    publications: [ /* { texte: "", image: "assets/social/x.jpg", url: "" } */ ],
    videoUrl: "", projectUrl: "", socialPageUrl: "", githubUrl: "", results: "" }
];
