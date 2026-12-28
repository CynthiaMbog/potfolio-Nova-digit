// Tout le contenu du site se modifie ici. Un champ vide n'est jamais affiché.
const AGENCE = {
  whatsapp: "32472974766", email: "cynthiaashleymbog28@gmail.com",
  linkedin: "", facebook: "",
  formEndpoint: "" // ex. https://formspree.io/f/xxxx ; vide = envoi par e-mail
};
// category : facebook | tiktok | linkedin | graphisme | video | site. published:false = masqué.
const social = (id, client, extra) => ({ id, client, title: client, category: "facebook",
  role: "Création de la page et des contenus publiés", published: true, ...extra });
const PROJETS = [
  { id: "safad-livret", published: true, category: "graphisme", title: "SAFAD Transit — livret professionnel",
    client: "SAFAD Transit SARL", sector: "Transport, transit et logistique",
    description: "Un livret de présentation de 12 pages conçu pour mettre en valeur l’entreprise, ses services et ses engagements.",
    role: "Conception graphique et réalisation du livret", services: ["Présentation de l’entreprise", "Mise en page", "Supports de communication"],
    date: "2026", visitLabel: "Consulter le livret",
    projectUrl: "Réalisations/Livret%20professionnel%20SAFAD_20260902_154849_0000.pdf" },
  { id: "safad-site", published: true, category: "site", title: "SAFAD Transit — site vitrine",
    client: "SAFAD Transit SARL", sector: "Transport, transit et logistique",
    description: "Un site vitrine pour présenter l’expertise et les services logistiques de SAFAD Transit.",
    services: ["Présentation de l’entreprise", "Services", "Expertise", "Contact"],
    projectUrl: "https://safad-transit.netlify.app/" },
  { id: "linda-site", published: true, category: "site", title: "Linda Mbella — univers de mode",
    client: "Linda Mbella", sector: "Mode et stylisme",
    description: "Un site qui présente le parcours, la vision et le savoir-faire de la styliste-modéliste Linda Mbella.",
    services: ["Présentation", "Parcours", "Univers de création", "Contact"],
    projectUrl: "https://siteweblinda.netlify.app/" },
  { id: "mahol-makom-site", published: true, category: "site", title: "Mahol Makom — héritage & leadership",
    client: "Mahol Makom", sector: "Culture et communauté Basa’a",
    description: "Une plateforme qui met en lumière l’héritage Basa’a, ses figures de leadership et les talents de sa communauté.",
    services: ["Présentation", "Héritage Basa’a", "Leadership", "Recherche de profils"],
    projectUrl: "https://site-mahom-ma-nkong.netlify.app/" },
  social("sal-stays", "SAL Stays", { category: "tiktok", socialPageUrl: "https://www.tiktok.com/@salstays?lang=fr", linkLabel: "Voir le compte TikTok" }),
  social("safad", "SAFAD Transit SARL", { socialPageUrl: "https://www.facebook.com/profile.php?id=61586964252549", linkLabel: "Voir la page Facebook" }),
  social("ml-residence", "ML Residence", { socialPageUrl: "https://www.facebook.com/profile.php?id=61558505828542", linkLabel: "Voir la page Facebook" }),
  // Modèle complet à copier :
  { id: "modele", published: false, category: "linkedin", title: "", client: "", sector: "", description: "",
    context: "", objectives: "", role: "", services: [], tools: [], date: "", coverImage: "", gallery: [],
    publications: [ /* { texte: "", image: "assets/social/x.jpg", url: "" } */ ],
    videoUrl: "", projectUrl: "", socialPageUrl: "", githubUrl: "", results: "" }
];
