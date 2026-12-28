const $ = s => document.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const CATS = { facebook: "Facebook", tiktok: "TikTok", linkedin: "LinkedIn", graphisme: "Création graphique", video: "Vidéos", site: "Sites internet" };
const visibles = PROJETS.filter(p => p.published);

function liste(filtre = "tout") {
  const l = visibles.filter(p => filtre === "tout" || p.category === filtre);
  $("#projets").innerHTML = l.length ? l.map((p, i) => {
    const url = p.projectUrl || p.socialPageUrl || p.githubUrl;
    const label = p.visitLabel || (p.projectUrl ? "Visiter le site" : `Voir sur ${CATS[p.category]}`);
    return `<li>
      <span class="project-number">${String(i + 1).padStart(2, "0")}</span>
      <div class="project-copy">
        <span class="project-client">${esc(p.client || CATS[p.category])} <span class="project-category">${esc(CATS[p.category])}</span></span>
        <button class="project-title" type="button" data-id="${esc(p.id)}"><strong>${esc(p.title)}</strong><span aria-hidden="true">↗</span></button>
        <p>${esc(p.description)}</p>
      </div>
      ${url ? `<a class="project-visit" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} <span aria-hidden="true">↗</span></a>` : ""}
    </li>`;
  }).join("")
    : `<li class="vide">Les réalisations de cette catégorie seront bientôt présentées. <a href="#contact">Demandez-moi des exemples</a>.</li>`;
}
$("#filtres").innerHTML = [["tout", "Toutes les réalisations"], ...Object.entries(CATS)]
  .map(([k, v], i) => `<button data-f="${k}" aria-pressed="${!i}">${v}</button>`).join("");
$("#filtres").onclick = e => { const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#filtres button").forEach(x => x.setAttribute("aria-pressed", x === b)); liste(b.dataset.f); };

function video(u) {
  if (!u) return "";
  const y = u.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
  return y ? `<iframe src="https://www.youtube-nocookie.com/embed/${y[1]}" title="Vidéo" allowfullscreen></iframe>`
    : `<video src="${esc(u)}" controls preload="metadata" playsinline></video>`;
}
const img = s => `<a href="${esc(s)}" target="_blank" rel="noopener"><img src="${esc(s)}" alt="Visuel du projet" loading="lazy"></a>`;
const lien = (u, t) => u ? `<a class="button" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>` : "";
function fiche(p) {
  const champs = [["Client", p.client], ["Secteur", p.sector], ["Catégorie", CATS[p.category]], ["Date", p.date],
    ["Contexte", p.context], ["Objectifs", p.objectives], ["Mon rôle", p.role],
    ["Livrables", p.services?.join(", ")], ["Outils", p.tools?.join(", ")], ["Résultats", p.results]];
  $("#contenu").innerHTML = `<h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><dl>${champs.filter(c => c[1])
    .map(c => `<dt>${c[0]}</dt><dd>${esc(c[1])}</dd>`).join("")}</dl>${video(p.videoUrl)}
    ${(p.gallery || []).map(img).join("")}
    ${(p.publications || []).map(x => `<article><p>${esc(x.texte)}</p>${x.image ? img(x.image) : ""}${lien(x.url, "Voir la publication originale")}</article>`).join("")}
    <p>${lien(p.socialPageUrl, p.linkLabel || "Voir la page " + CATS[p.category])}${lien(p.projectUrl, p.visitLabel || "Visiter le site")}${lien(p.githubUrl, "Voir le code sur GitHub")}</p>`;
  $("#fiche").showModal();
}
$("#projets").onclick = e => { const b = e.target.closest("[data-id]"); if (b) fiche(visibles.find(p => p.id === b.dataset.id)); };
$("#fermer").onclick = () => $("#fiche").close();
$("#fiche").addEventListener("close", () => $("#contenu").innerHTML = "");
$("#apercu").innerHTML = visibles.map(p => `<li><a href="#realisations">${esc(p.title)}<span>${CATS[p.category]}</span></a></li>`).join("");

const numeroWhatsApp = AGENCE.whatsapp.replace(/^(\d{2})(\d{3})(\d{2})(\d{2})(\d{2})$/, "+$1 $2 $3 $4 $5");
$("#liens").innerHTML = lien(AGENCE.whatsapp && "https://wa.me/" + AGENCE.whatsapp, "WhatsApp · " + numeroWhatsApp)
  + lien("mailto:" + AGENCE.email, AGENCE.email) + lien(AGENCE.linkedin, "LinkedIn") + lien(AGENCE.facebook, "Facebook");
if (!AGENCE.formEndpoint) $("#note").textContent = "Le formulaire ouvre votre messagerie : le message part quand vous l’envoyez depuis celle-ci.";
$("#form").onsubmit = async e => {
  e.preventDefault(); const d = new FormData(e.target);
  if (!AGENCE.formEndpoint) {
    location.href = `mailto:${AGENCE.email}?subject=${encodeURIComponent("Projet : " + d.get("Prestation"))}&body=${encodeURIComponent([...d].map(x => x.join(" : ")).join("\n"))}`;
    return;
  }
  try { const r = await fetch(AGENCE.formEndpoint, { method: "POST", body: d, headers: { Accept: "application/json" } });
    if (!r.ok) throw 0; e.target.reset(); $("#note").textContent = "Votre message a été envoyé.";
  } catch { $("#note").textContent = "L’envoi a échoué. Écrivez-moi par e-mail ou WhatsApp."; }
};
liste();
