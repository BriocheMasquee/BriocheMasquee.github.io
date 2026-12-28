const translations={
fr:{headline:"Le Fournil<br><em>Masqué</em>",tagline:"Des idées bien levées.",intro:"Logiciels, outils VTT et créations de ressources pour jeu de rôle par",explore:"Explorer les créations",projects:"Les créations.",all:"Tous",software:"Logiciels",vtt:"VTT",rpg:"JDR",platforms:"Toutes les plateformes",search:"Rechercher",searchLabel:"Rechercher un projet",platformLabel:"Filtrer par plateforme VTT",empty:"Aucune création ne correspond à cette recherche.",reset:"Tout afficher",about:"À propos...",aboutText:"Le Fournil Masqué rassemble mes projets de développement d'outils et de création de ressources pour différents jeux de rôle que j'affectionne. C'est un espace indépendant de créativité et de partage.",aiNote:"Ce site web et ses illustrations ont été réalisés avec l'aide de l'intelligence artificielle. Cette mention concerne uniquement le site, et non les projets présentés.",top:"Retour en haut ↑",soon:"À venir",discord:"Discord, serveur à venir",themeLight:"Activer le thème clair",themeDark:"Activer le thème sombre",close:"Fermer la fiche",type:"Support / format",stage:"Avancement",languages:"Langues disponibles",unknown:"À confirmer",features:"Fonctionnalités",version:"Version",license:"Licence",resources:"Ressources",none:"Ressources non publiées pour le moment.",discover:"Découvrir le projet",project:"projet",projectsCount:"projets",nav:"Navigation principale",filter:"Filtrer par catégorie",avatar:"Brioche masquée devant un four à pain, emblème du Fournil Masqué",title:"Le Fournil Masqué — Créations"},
en:{headline:"Le Fournil<br><em>Masqué</em>",tagline:"Ideas on the rise.",intro:"Software, VTT tools and tabletop RPG resources created by",explore:"Explore projects",projects:"The creations.",all:"All",software:"Software",vtt:"VTT",rpg:"RPG",platforms:"All platforms",search:"Search",searchLabel:"Search projects",platformLabel:"Filter by VTT platform",empty:"No projects match your search.",reset:"Show all",about:"About...",aboutText:"Le Fournil Masqué brings together my projects to develop tools and create resources for various tabletop roleplaying games I enjoy. It is an independent space for creativity and sharing.",aiNote:"This website and its illustrations were created with the help of artificial intelligence. This disclosure applies only to the website, not to the featured projects.",top:"Back to top ↑",soon:"Coming soon",discord:"Discord server coming soon",themeLight:"Enable light theme",themeDark:"Enable dark theme",close:"Close project details",type:"Platform / format",stage:"Status",languages:"Available languages",unknown:"To be confirmed",features:"Features",version:"Version",license:"License",resources:"Resources",none:"Resources have not been published yet.",discover:"Explore project",project:"project",projectsCount:"projects",nav:"Main navigation",filter:"Filter by category",avatar:"Masked brioche in front of a bread oven, Le Fournil Masqué emblem",title:"Le Fournil Masqué — Creations"}};
let data={}, config={}, lang="fr", category="Tous", selected=null;
const el=id=>document.getElementById(id),grid=el("grid"),query=el("query"),platform=el("platform"),modal=el("detail"),theme=el("theme"),filters=[...document.querySelectorAll(".filter[data-filter]")],languageButtons=[...document.querySelectorAll("[data-lang]")];
const t=()=>translations[lang], fold=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""), local=d=>lang==="en"?{...d,...d.en}:d;
const escape=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function update(){
 const term=fold(query.value.trim());platform.hidden=category!=="VTT";let count=0;
 for(const card of grid.querySelectorAll(".project")){const d=data[card.dataset.id], ld=local(d);
 const show=(category==="Tous"||d.cat===category)&&(category!=="VTT"||platform.value==="Toutes"||d.platform===platform.value)&&fold([ld.title,ld.summary,ld.type,ld.tag,d.title,d.cat,d.languages.join(" ")].join(" ")).includes(term);
 card.hidden=!show;count+=Number(show)}
 el("count").textContent=count+" "+(count===1?t().project:t().projectsCount);el("empty").hidden=count>0;
}
function render(){
 grid.innerHTML=Object.values(data).map(d=>{const x=local(d), langs=d.languages.length?d.languages.map(s=>'<span>'+escape(s)+'</span>').join(""):'<small>'+escape(t().unknown)+'</small>';
 return '<button class="project" data-id="'+escape(d.id)+'"><div class="tile-visual"><img loading="lazy" decoding="async" src="'+escape(d.image)+'" alt="'+escape(x.alt)+'">'+(d.platform?'<span class="tile-platform">'+escape(d.platform)+'</span>':'')+'</div><div class="content"><div class="meta"><span class="tag">'+escape(x.tag)+'</span><span class="status">'+escape(x.stage)+'</span></div><h3>'+escape(x.title)+'</h3><p>'+escape(x.summary)+'</p><div class="card-languages" aria-label="'+escape(t().languages)+'">'+langs+'</div><div class="open-label">'+escape(t().discover)+' <span aria-hidden="true">↗</span></div></div></button>'}).join("");
 grid.querySelectorAll(".project").forEach(card=>card.onclick=()=>openDetail(card.dataset.id,card));update();
}
function openDetail(id,card){
 selected=card;const d=local(data[id]), original=data[id];
 el("detailImg").src=original.image;el("detailImg").alt=d.alt;el("detailTitle").textContent=d.title;el("detailTag").textContent=d.tag;el("detailText").textContent=d.text;el("detailType").textContent=d.type;el("stageLabel").textContent=original.versionPrimary?t().version:t().stage;el("detailStage").textContent=original.versionPrimary?d.version:d.stage;el("detailStatus").textContent=original.versionPrimary?"":d.stage;el("detailStatus").hidden=Boolean(original.versionPrimary);el("detailStatus").setAttribute("style",original.versionPrimary?"display:none":"");
 el("detailLanguages").textContent=original.languages.join(" · ")||t().unknown;el("detailLangNote").textContent=d.langNote||"";
 el("detailFeatures").replaceChildren();if(d.screenshot){const shot=document.createElement("img");shot.src=d.screenshot;shot.alt=d.screenshotAlt||d.title;shot.setAttribute("style","border:1px solid var(--line);border-radius:8px;display:block;width:100%;height:auto");const preview=document.createElement("a");preview.href=d.screenshot;preview.target="_blank";preview.rel="noopener noreferrer";preview.append(shot);const figure=document.createElement("figure");figure.setAttribute("style","margin:20px 0 0");figure.append(preview);if(d.screenshotCaption){const caption=document.createElement("figcaption");caption.textContent=d.screenshotCaption;caption.setAttribute("style","margin-top:6px;font-size:12px;color:var(--sub)");figure.append(caption)}el("detailFeatures").append(figure)}else if(d.features?.length){const heading=document.createElement("h3");heading.textContent=t().features;const list=document.createElement("ul");for(const item of d.features){const li=document.createElement("li");li.textContent=item;list.append(li)}el("detailFeatures").append(heading,list)}
 el("detailExtra").textContent=[d.extra,!original.versionPrimary&&d.version&&t().version+" : "+d.version,d.license&&t().license+" : "+d.license].filter(Boolean).join(" · ");el("detailExtra").hidden=!el("detailExtra").textContent;
 const links=el("detailResources");links.replaceChildren();if(d.links.length){for(const [label,url] of d.links){const a=document.createElement("a");if(!/^https:\/\//i.test(url)&&!url.startsWith("./"))continue;a.href=url;a.textContent=label+" ↗";a.target="_blank";a.rel="noopener noreferrer";links.append(a)}}else links.textContent=t().none;
 if(!modal.open)modal.showModal()
}
function applyLanguage(next){
 lang=next;document.documentElement.lang=lang;document.title=t().title;
 el("headline").innerHTML=t().headline;el("tagline").textContent=t().tagline;el("intro").textContent=t().intro;
 document.querySelector(".hero .solid").innerHTML=escape(t().explore)+' <span aria-hidden="true">→</span>';
 el("projects-title").textContent=t().projects;
 const categoryLabels={"Tous":t().all,"Logiciels":t().software,"VTT":t().vtt,"JDR":t().rpg};
 filters.forEach(f=>f.textContent=categoryLabels[f.dataset.filter]);platform.options[0].textContent=t().platforms;
 query.placeholder=t().search;query.setAttribute("aria-label",t().searchLabel);platform.setAttribute("aria-label",t().platformLabel);
 el("empty").firstChild.textContent=t().empty+" ";el("reset").textContent=t().reset;
 document.querySelector(".about h2").textContent=t().about;el("about-text").textContent=t().aboutText;el("ai-note").textContent=t().aiNote;document.querySelector(".footer a").textContent=t().top;
 document.querySelector(".discord-pending small").textContent=t().soon;document.querySelector(".discord-pending").setAttribute("aria-label",config.discordUrl ? (lang==="fr"?"Rejoindre le Discord":"Join Discord") : t().discord);
 document.querySelector(".nav").setAttribute("aria-label",t().nav);document.querySelector(".filters").setAttribute("aria-label",t().filter);document.querySelector(".hero-visual img").alt=t().avatar;
 el("close").setAttribute("aria-label",t().close);el("typeLabel").textContent=t().type;el("stageLabel").textContent=t().stage;el("languageLabel").textContent=t().languages;el("resourceHeading").textContent=t().resources;
 updateThemeLabel();languageButtons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));try{localStorage.setItem("brioche-language",lang)}catch{}
 render()
}
filters.forEach(b=>b.onclick=()=>{category=b.dataset.filter;platform.value="Toutes";filters.forEach(f=>f.setAttribute("aria-pressed",String(f===b)));update()});
query.addEventListener("input",update);platform.addEventListener("change",update);el("reset").onclick=()=>{query.value="";filters[0].click();query.focus()};
el("close").onclick=()=>modal.close();modal.addEventListener("click",e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});modal.addEventListener("close",()=>selected?.focus());
function updateThemeLabel(){const dark=document.documentElement.dataset.theme==="dark";theme.textContent=dark?"☀":"☾";theme.setAttribute("aria-label",dark?t().themeLight:t().themeDark);theme.title=dark?t().themeLight:t().themeDark}
function setTheme(next){document.documentElement.dataset.theme=next;updateThemeLabel();try{localStorage.setItem("brioche-theme",next)}catch{}}
try{const saved=localStorage.getItem("brioche-theme");if(saved==="light"||saved==="dark")setTheme(saved);const l=localStorage.getItem("brioche-language");if(l==="en"||l==="fr")lang=l}catch{}
theme.onclick=()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");languageButtons.forEach(b=>b.onclick=()=>applyLanguage(b.dataset.lang));


async function start(){
 try {
 const [catalogue,settings]=await Promise.all([fetch("data/catalogue.json",{cache:"no-cache"}),fetch("data/site.json",{cache:"no-cache"})]);
 if(!catalogue.ok||!settings.ok)throw Error("Catalogue unavailable");
 data=await catalogue.json();config=await settings.json();
 if(config.discordUrl && /^https:\/\/(discord\.gg\/|discord\.com\/invite\/)/i.test(config.discordUrl)){const old=el("discord"),a=document.createElement("a");a.id=old.id;a.className=old.className;a.innerHTML=old.innerHTML;a.href=config.discordUrl;a.target="_blank";a.rel="noopener noreferrer";old.replaceWith(a)}else config.discordUrl="";
 el("load-status").hidden=true;applyLanguage(lang);
 }catch(error){const status=el("load-status");status.className="error";status.textContent="Catalogue indisponible. Rechargez la page ou ouvrez le site via un serveur HTTP local. / Catalogue unavailable. Reload the page or use a local HTTP server.";console.error(error)}
}
start();
