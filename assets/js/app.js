/* BAFOUANA EMPIRE — BJ MULTI SERVICES · application front (sans serveur) */
(()=>{
'use strict';
const D=window.BJ, IMG='assets/img/';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let LANG=store.get('bj_lang','fr'); if(!['fr','en'].includes(LANG))LANG='fr';
const t=x=>Array.isArray(x)?(LANG==='en'?x[1]:x[0]):x;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=n=>n.toLocaleString(LANG==='en'?'en-GB':'fr-FR').replace(/\u202f|\u00a0/g,' ');
const money=v=>v===0?t(S.free):v==null?t(S.quote):Array.isArray(v)?(typeof v[0]==='number'?`${nf(v[0])} ${t(S.to)} ${nf(v[1])} F`:t(v)):`${nf(v)} F`;
const wa=(num,txt)=>'https://wa.me/'+(num==='FR'?D.FR:D.CG)+'?text='+encodeURIComponent(txt);
const br=id=>D.branches.find(b=>b.id===id);
const page=document.body.dataset.page, param=k=>new URLSearchParams(location.search).get(k);

/* Icônes (traits 2 px, style minimal) */
const P={search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L21 8H6"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',chev:'<path d="m6 9 6 6 6-6"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="M20 6 9 17l-5-5"/>',phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',pin:'<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',touch:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',bag:'<path d="M6 7h12l1 14H5z"/><path d="M9 7a3 3 0 0 1 6 0"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',truck:'<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
 wa:'<path d="M20.5 3.5A11 11 0 0 0 3.2 17.1L2 22l5-1.3A11 11 0 1 0 20.5 3.5zM12 20a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.7-.8s-.4-.1-.5.1-.6.8-.8 1-.3.1-.5 0a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1 2.7 11.6 11.6 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" fill="currentColor" stroke="none"/>'};
const I=(k,cls='')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]}</svg>`;

/* Textes d'interface */
const S={
 home:['Accueil','Home'],group:['Le groupe','The group'],acts:['Nos activités','Our businesses'],allActs:['Voir toutes nos activités','See all our businesses'],shop:['Boutique','Shop'],book:['Réservations','Bookings'],contact:['Contact','Contact'],faq:['FAQ','FAQ'],
 search:['Rechercher','Search'],searchPh:['Rechercher un produit, un service, une page…','Search for a product, a service, a page…'],noRes:['Aucun résultat.','No results.'],account:['Mon espace','My account'],cart:['Panier','Basket'],menuL:['Menu','Menu'],
 free:['Gratuit','Free'],quote:['Sur devis','On quotation'],to:['à','to'],add:['Ajouter','Add'],added:['Ajouté','Added'],addedT:['Ajouté au panier','Added to basket'],discover:['Découvrir','Discover'],
 indicative:['Prix indicatifs, confirmés par notre équipe avant la livraison.','Indicative prices, confirmed by our team before delivery.'],
 legalN:['Mentions légales','Legal notice'],privacy:['Confidentialité','Privacy'],terms:['Conditions générales','Terms & conditions'],
 rights:['Tous droits réservés.','All rights reserved.'],legalName:['BAFOUANA EMPIRE — nom commercial BJ MULTI SERVICES','BAFOUANA EMPIRE — trading as BJ MULTI SERVICES'],
 waUs:['Nous écrire sur WhatsApp','Message us on WhatsApp'],hours:['Horaires','Opening hours'],where:['Où','Where'],tarifs:['Nos tarifs','Our prices'],service:['Prestation','Service'],price:['Prix (FCFA)','Price (FCFA)'],offer:['Ce que nous proposons','What we offer'],
 name:['Nom et prénom','Full name'],tel:['Téléphone (WhatsApp)','Phone (WhatsApp)'],msg:['Message','Message'],send:['Envoyer','Send'],optional:['(facultatif)','(optional)'],required:['Ce champ est obligatoire.','This field is required.'],badTel:['Numéro de téléphone invalide.','Invalid phone number.'],
 illus:['Illustration','Illustration'],draft:['Document provisoire, à faire valider par un juriste avant la mise en production.','Provisional document, to be reviewed by a lawyer before going live.'],
 pending:['En attente de confirmation','Awaiting confirmation'],soon:['Bientôt disponible','Coming soon']
};

/* ---------- En-tête et pied de page ---------- */
const navLinks=[['index.html','home'],['groupe.html','group'],['dd','acts'],['boutique.html','shop'],['reservation.html','book'],['contact.html','contact']];
const cur=f=>{const p=location.pathname.split('/').pop()||'index.html';return p===f?' aria-current="page"':''};
function header(){
 const dd=D.branches.map(b=>`<a href="${b.id}.html" style="--c:${b.c}"><img src="${IMG}logo-${b.id}.jpg" alt="" width="44" height="44" loading="lazy"><div><b>${b.n}</b><span>${t(b.tag)}</span></div></a>`).join('')+`<a class="all" href="activites.html">${t(S.allActs)} ${I('arrow')}</a>`;
 return `<a class="skip" href="#main">${LANG==='en'?'Skip to content':'Aller au contenu'}</a>
 <header class="hdr"><div class="wrap">
  <a class="brand" href="index.html" aria-label="BAFOUANA EMPIRE — ${t(S.home)}"><img class="brand-lp" src="${IMG}logo-paysage.jpg" alt="BAFOUANA EMPIRE — groupe de service" width="160" height="58"><span class="brand-sub">BJ MULTI SERVICES</span></a>
  <nav class="mainnav" id="mainnav" aria-label="${LANG==='en'?'Main':'Principale'}">${navLinks.map(([h,k])=>h==='dd'?`<div class="dd"><button aria-expanded="false" aria-haspopup="true">${t(S[k])} ${I('chev')}</button><div class="dd-menu">${dd}</div></div>`:`<a href="${h}"${cur(h)}>${t(S[k])}</a>`).join('')}<a class="mobile-only" href="compte.html">${t(S.account)}</a><div class="lang mobile-only" role="group" aria-label="Langue / Language"><button data-lang="fr" aria-pressed="${LANG==='fr'}">Français</button><button data-lang="en" aria-pressed="${LANG==='en'}">English</button></div></nav>
  <div class="tools">
   <button class="icon-btn" id="openSearch" aria-label="${t(S.search)}">${I('search')}</button>
   <div class="lang" role="group" aria-label="Langue / Language"><button data-lang="fr" aria-pressed="${LANG==='fr'}">FR</button><button data-lang="en" aria-pressed="${LANG==='en'}">EN</button></div>
   <a class="icon-btn hide-sm" href="compte.html" aria-label="${t(S.account)}">${I('user')}</a>
   <a class="icon-btn" href="panier.html" aria-label="${t(S.cart)}">${I('cart')}<span class="badge" id="cartN"></span></a>
   <button class="icon-btn burger" id="burger" aria-label="${t(S.menuL)}" aria-expanded="false" aria-controls="mainnav">${I('menu')}</button>
  </div></div></header>
 <div class="search-panel" id="searchPanel" role="dialog" aria-modal="true" aria-label="${t(S.search)}"><div class="search-box"><label class="sr" for="q">${t(S.search)}</label><input id="q" type="search" placeholder="${t(S.searchPh)}" autocomplete="off"><div class="search-res" id="qres"></div></div></div>`;
}
function footer(){
 return `<footer class="ftr"><div class="wrap"><div class="cols">
  <div><a class="brand" href="index.html"><img class="brand-lp" src="${IMG}logo-paysage.jpg" alt="BAFOUANA EMPIRE — groupe de service" width="200" height="72"><span class="brand-sub">BJ MULTI SERVICES</span></a>
   <p style="margin-top:16px">${LANG==='en'?'A Congolese group of six service businesses, with an African ambition.':'Un groupe congolais de six activités de services, à l’ambition africaine.'}</p>
   <p>${I('phone','').replace('<svg','<svg style="width:16px;height:16px;display:inline;vertical-align:-3px;margin-right:6px"')}<a href="tel:+242064962355">${D.PHONE_CG}</a><br><span style="margin-left:22px"></span><a href="tel:+33758107043">${D.PHONE_FR}</a></p></div>
  <div><h4>${t(S.acts)}</h4><ul>${D.branches.map(b=>`<li><a href="${b.id}.html">${b.n}</a></li>`).join('')}</ul></div>
  <div><h4>${LANG==='en'?'Customers':'Clients'}</h4><ul><li><a href="boutique.html">${t(S.shop)}</a></li><li><a href="reservation.html">${t(S.book)}</a></li><li><a href="panier.html">${t(S.cart)}</a></li><li><a href="compte.html">${t(S.account)}</a></li><li><a href="faq.html">${t(S.faq)}</a></li></ul></div>
  <div><h4>${LANG==='en'?'Company':'Entreprise'}</h4><ul><li><a href="groupe.html">${t(S.group)}</a></li><li><a href="contact.html">${t(S.contact)}</a></li><li><a href="mentions-legales.html">${t(S.legalN)}</a></li><li><a href="confidentialite.html">${t(S.privacy)}</a></li><li><a href="conditions.html">${t(S.terms)}</a></li></ul></div>
 </div><div class="bottom"><span>© ${new Date().getFullYear()} ${t(S.legalName)}. ${t(S.rights)}</span><div class="lang" role="group" aria-label="Langue / Language"><button data-lang="fr" aria-pressed="${LANG==='fr'}">FR</button><button data-lang="en" aria-pressed="${LANG==='en'}">EN</button></div></div></div></footer>
 <a class="wa-float" href="${wa('CG',LANG==='en'?'Hello BJ MULTI SERVICES, I would like some information.':'Bonjour BJ MULTI SERVICES, je voudrais des informations.')}" target="_blank" rel="noopener" aria-label="${t(S.waUs)}">${I('wa')}</a>
 <div class="toast" id="toast" role="status" aria-live="polite"></div>`;
}

/* ---------- Panier ---------- */
const catalog=()=>[...D.products.map(p=>({id:p[0],b:p[1],cat:p[2],n:p[3],p:p[4],f:p[5],img:IMG+'cat-'+p[2]+'.jpg'})),...D.menu.map(m=>({id:m[0],b:'restaurant',cat:m[1],n:m[2],d:m[3],p:m[4],f:m[5],img:IMG+'resto-photo.jpg'}))];
const item=id=>catalog().find(x=>x.id===id);
const getCart=()=>store.get('bj_cart',[]).filter(l=>item(l.id));
const setCart=c=>{store.set('bj_cart',c);badge()};
const badge=()=>{const n=getCart().reduce((a,l)=>a+l.q,0),e=$('#cartN');if(e){e.textContent=n||'';e.dataset.n=n}};
function addToCart(id,btn){const c=getCart(),l=c.find(x=>x.id===id);l?l.q++:c.push({id,q:1});setCart(c);toast(t(S.addedT)+' · '+t(item(id).n));if(btn){btn.classList.add('done');btn.innerHTML=I('check')+t(S.added);setTimeout(()=>{btn.classList.remove('done');btn.innerHTML=I('plus')+t(S.add)},1400)}}
let tt;function toast(m){const e=$('#toast');if(!e)return;e.textContent=m;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),2200)}

const pcard=x=>{const b=br(x.b);return `<article class="pcard" id="p-${x.id}" style="--c:${b.c}"><div class="img"><img src="${x.img}" alt="" loading="lazy" width="300" height="200"></div><div class="b"><span class="br">${b.n}</span><h3>${esc(t(x.n))}</h3>${x.d&&t(x.d)?`<span class="meta">${esc(t(x.d))}</span>`:''}<div class="row"><span class="price">${money(x.p)}</span><button class="add" data-add="${x.id}">${I('plus')}${t(S.add)}</button></div></div></article>`};
const svcAll=()=>D.branches.filter(b=>b.rows).flatMap(b=>b.rows.map((r,i)=>({b:b.id,n:r[0],p:r[1],i})));
const svcLink=s=>({game:'reservation.html?s='+(s.i===2?'game-3h':s.i===5?'game-tournoi':'game-1h'),secretary:'secretary.html#devis',travel:s.i===0?'reservation.html?s=travel-diag':'travel.html#devis',delivery:'delivery.html#course'})[s.b];
const scard=s=>{const b=br(s.b);return `<article class="pcard" style="--c:${b.c}"><div class="img logo"><img src="${IMG}logo-${b.id}.jpg" alt="" loading="lazy" width="300" height="200"></div><div class="b"><span class="br">${b.n}</span><h3>${esc(t(s.n))}</h3><div class="row"><span class="price">${money(s.p)}</span><a class="add" href="${svcLink(s)}">${t(s.b==='game'||s.i===0&&s.b==='travel'?S.book:['Demander','Request'])}</a></div></div></article>`};

/* ---------- Composants communs ---------- */
const phead=(title,lead,crumb)=>`<section class="phead"><div class="wrap"><div class="crumb"><a href="index.html">${t(S.home)}</a> / ${esc(crumb||title)}</div><h1>${esc(title)}</h1>${lead?`<p class="lead">${lead}</p>`:''}</div></section>`;
const notice=(txt,kind='')=>`<div class="notice ${kind}">${I('info')}<div>${txt}</div></div>`;
const bcard=b=>`<a class="bcard rv" href="${b.id}.html" style="--c:${b.c}"><div class="media"><img src="${IMG}${b.id}.jpg" alt="${t(S.illus)} ${b.n}" loading="lazy" width="900" height="560"><img class="lg" src="${IMG}logo-${b.id}.jpg" alt="Logo ${b.n}" width="64" height="64" loading="lazy"></div><div class="body"><span class="tag">${t(b.tag)}</span><h3>${b.n}</h3><p>${t(b.short)}</p><span class="status">${t(b.status)}</span><span class="link">${t(S.discover)} ${I('arrow')}</span></div></a>`;
function field(name,label,type='text',opts={}){const req=opts.req!==false;const id='f-'+name;const extra=opts.attrs||'';
 if(type==='select')return `<label for="${id}"><span>${label}${req?'':' <span class="opt">'+t(S.optional)+'</span>'}</span><select id="${id}" name="${name}" ${req?'required':''} ${extra}>${opts.options}</select><span class="err" id="${id}-e"></span></label>`;
 if(type==='textarea')return `<label for="${id}"><span>${label}${req?'':' <span class="opt">'+t(S.optional)+'</span>'}</span><textarea id="${id}" name="${name}" ${req?'required':''} ${extra}>${esc(opts.value||'')}</textarea><span class="err" id="${id}-e"></span></label>`;
 return `<label for="${id}"><span>${label}${req?'':' <span class="opt">'+t(S.optional)+'</span>'}</span><input id="${id}" name="${name}" type="${type}" ${req?'required':''} value="${esc(opts.value||'')}" ${extra}><span class="err" id="${id}-e"></span></label>`}
function validate(form){let ok=true;$$('[name]',form).forEach(el=>{const e=$('#'+el.id+'-e');if(!e)return;let m='';const v=el.value.trim();
 if(el.required&&!v)m=t(S.required);else if(el.type==='tel'&&v&&!/^\+?[0-9 ()-]{8,18}$/.test(v))m=t(S.badTel);
 e.textContent=m;el.setAttribute('aria-invalid',m?'true':'false');if(m&&ok){ok=false;el.focus()}});return ok}
const profile=()=>store.get('bj_profile',{});
const oid=p=>{const d=new Date(),z=n=>String(n).padStart(2,'0');return p+z(d.getFullYear()%100)+z(d.getMonth()+1)+z(d.getDate())+'-'+Math.random().toString(36).slice(2,6).toUpperCase()};
const sendPanel=(title,body,link)=>`<div class="panel" style="border-color:#C9E7D5">${notice(body,'ok')}<h2 style="font-size:24px">${title}</h2><p>${LANG==='en'?'Your request is only received by our team once you send the WhatsApp message.':'Votre demande ne parvient à notre équipe qu’une fois le message WhatsApp envoyé.'}</p><a class="btn btn-wa" href="${link}" target="_blank" rel="noopener">${I('wa')}${LANG==='en'?'Send on WhatsApp':'Envoyer sur WhatsApp'}</a> <a class="btn btn-ghost" href="compte.html">${t(S.account)}</a></div>`;

/* ---------- Pages ---------- */
const R={};
R.home=()=>`
<section class="hero hero-bg"><video class="hero-video" autoplay muted loop playsinline preload="auto" poster="${IMG}lion-trone-hd.jpg" aria-hidden="true"><source src="assets/video/lion-trone-hd.mp4" type="video/mp4"></video><div class="hero-shade"></div><div class="wrap">
 <div><span class="eyebrow">BAFOUANA EMPIRE · ${LANG==='en'?'Republic of the Congo':'République du Congo'}</span>
  <h1>${LANG==='en'?'One group. Six areas of expertise. One shared ambition.':'Un groupe. Six expertises. Une ambition commune.'}</h1>
  <p>${LANG==='en'?'BJ MULTI SERVICES brings together accessible, practical services to make everyday life easier, support your projects and meet your needs.':'BJ MULTI SERVICES réunit des solutions accessibles et pratiques pour simplifier votre quotidien, accompagner vos projets et répondre à vos besoins.'}</p>
  <div class="ctas"><a class="btn btn-gold" href="activites.html">${LANG==='en'?'Discover our businesses':'Découvrir nos activités'}</a><a class="btn btn-outline-light" href="boutique.html">${LANG==='en'?'Explore our services':'Explorer nos services'}</a></div>
  <div class="hero-facts"><div><b>${LANG==='en'?'6 businesses':'6 activités'}</b>${LANG==='en'?'One customer service':'Un seul service client'}</div><div><b>Congo</b>${LANG==='en'?'Where it all starts':'Notre point de départ'}</div><div><b>${LANG==='en'?'Africa':'Afrique'}</b>${LANG==='en'?'Our horizon':'Notre horizon'}</div></div>
 </div>
<span class="hero-cap">${t(S.illus)}</span>
</div></section>
<section class="section"><div class="wrap">
 <div class="center"><span class="eyebrow">${t(S.acts)}</span><h2>${LANG==='en'?'Six complementary businesses':'Six activités complémentaires'}</h2><p class="lead">${LANG==='en'?'Each business has its own identity and its own team, with the same standards of quality and service.':'Chaque activité a son identité et son équipe, avec les mêmes exigences de qualité et de service.'}</p></div>
 <div class="grid g3" style="margin-top:40px">${D.branches.map(bcard).join('')}</div>
</div></section>
<section class="vsec"><video class="hero-video" autoplay muted loop playsinline preload="none" poster="${IMG}lion-debout-hd.jpg" aria-hidden="true"><source src="assets/video/lion-debout-hd.mp4" type="video/mp4"></video><div class="hero-shade"></div><div class="wrap">
 <div class="vsec-in rv"><span class="eyebrow">${t(S.group)}</span><h2>${LANG==='en'?'A Congolese group with an African ambition':'Un groupe congolais à l’ambition africaine'}</h2>
  <p class="lead">${LANG==='en'?'BAFOUANA EMPIRE was born from a conviction: Congolese families and businesses deserve modern, reliable and accessible services. We are building a strong, self-funded group in the Congo, with the ambition of taking this model across the whole of Africa.':'BAFOUANA EMPIRE est né d’une conviction : les familles et les entreprises congolaises méritent des services modernes, fiables et accessibles. Nous bâtissons au Congo un groupe solide, financé sur fonds propres, avec l’ambition de porter ce modèle dans toute l’Afrique.'}</p>
  <div class="pillars">${[[['Mission','Mission'],['Des services de qualité, accessibles et fiables.','Quality, accessible and reliable services.']],[['Vision','Vision'],['Devenir un groupe de référence au Congo, puis s’étendre dans toute l’Afrique.','Become a leading group in the Congo, then expand across Africa.']],[['Valeurs','Values'],['Qualité, proximité, fiabilité, innovation.','Quality, proximity, reliability, innovation.']],[['Engagement','Commitment'],['Créer des emplois et de la valeur au Congo et en Afrique.','Create jobs and value in the Congo and across Africa.']]].map(([a,b])=>`<div><b>${t(a)}</b><span>${t(b)}</span></div>`).join('')}</div>
  <p style="margin-top:24px"><a class="link" href="groupe.html" style="--c:#E3C27A">${LANG==='en'?'Learn more about the group':'En savoir plus sur le groupe'} ${I('arrow')}</a></p></div></div><span class="hero-cap">${t(S.illus)}</span></section>
<section class="section"><div class="wrap">
 <span class="eyebrow">${t(S.shop)}</span><h2>${LANG==='en'?'Popular products and services':'Produits et services populaires'}</h2>
 <div class="chips" role="group" aria-label="Filtres">${[['all',['Tout','All']],['market',['BJ MARKET','BJ MARKET']],['restaurant',['BJ RESTAURANT','BJ RESTAURANT']],['svc',['Services','Services']]].map(([k,l],i)=>`<button class="chip" data-f="${k}" aria-pressed="${i===0}">${t(l)}</button>`).join('')}</div>
 <div class="pgrid" id="pop"></div>
 <p class="meta" style="color:var(--muted);font-size:14px;margin-top:16px">${t(S.indicative)}</p>
 <p><a class="btn btn-primary" href="boutique.html">${LANG==='en'?'See the full catalogue':'Voir tout le catalogue'}</a></p>
</div></section>
<section class="section soft"><div class="wrap">
 <div class="center"><span class="eyebrow">${LANG==='en'?'Why us':'Pourquoi nous'}</span><h2>${LANG==='en'?'Why choose BJ MULTI SERVICES?':'Pourquoi choisir BJ MULTI SERVICES ?'}</h2></div>
 <div class="feat" style="margin-top:40px">${[['shield',['Qualité de service','Service quality'],['Des procédures claires, des produits contrôlés et un suivi de chaque commande.','Clear procedures, checked products and follow-up on every order.']],['pin',['Proximité','Proximity'],['Des équipes à Pointe-Noire, joignables sur WhatsApp et par téléphone.','Teams in Pointe-Noire, reachable on WhatsApp and by phone.']],['grid',['Diversité des solutions','A full range of services'],['Courses, repas, jeux, démarches, voyages et livraison au même endroit.','Groceries, meals, gaming, paperwork, travel and delivery in one place.']],['zap',['Innovation','Innovation'],['Commande et réservation en ligne, paiement mobile money en préparation.','Online ordering and booking, mobile money payment on the way.']],['touch',['Simplicité','Simplicity'],['Quelques clics pour commander, un message pour confirmer.','A few clicks to order, one message to confirm.']],['smile',['Satisfaction client','Customer satisfaction'],['Une réclamation ? Nous vous répondons et trouvons une solution.','A complaint? We answer and find a solution.']]].map(([i,a,b])=>`<div class="rv">${I(i)}<h3>${t(a)}</h3><p>${t(b)}</p></div>`).join('')}</div>
</div></section>
<section class="section"><div class="wrap">
 <span class="eyebrow">${LANG==='en'?'News':'Actualités'}</span><h2>${LANG==='en'?'News and offers':'Actualités et offres'}</h2>
 <div class="grid g4 news" style="margin-top:32px">${D.news.map(n=>{const b=br(n[1]);return `<article class="rv" style="--c:${b.c}"><span class="k">${t(n[2])} · ${b.n}</span><h3 style="font-size:18px">${t(n[3])}</h3><p>${t(n[4])}</p></article>`}).join('')}</div>
</div></section>
${contactBlock(true)}`;

function contactBlock(home){return `<section class="section ${home?'soft':''}" id="contact"><div class="wrap ctc">
 <div><span class="eyebrow">${t(S.contact)}</span><h2>${LANG==='en'?'Contact and support':'Contact et assistance'}</h2><p class="lead">${LANG==='en'?'A question, a quote, a complaint? Our team replies on WhatsApp and by phone.':'Une question, un devis, une réclamation ? Notre équipe vous répond sur WhatsApp et par téléphone.'}</p>
  <div class="ccard">${I('phone')}<div><b>${LANG==='en'?'Pointe-Noire (Congo)':'Pointe-Noire (Congo)'}</b><a href="tel:+242064962355">${D.PHONE_CG}</a><br><small>BJ MARKET, GAME, SECRETARY, DELIVERY, RESTAURANT</small></div></div>
  <div class="ccard">${I('phone')}<div><b>${LANG==='en'?'France — management':'France — direction'}</b><a href="tel:+33758107043">${D.PHONE_FR}</a><br><small>BJ TRAVEL · Campus France</small></div></div>
  <div class="ccard">${I('pin')}<div><b>BJ MARKET</b>Fond Tié-Tié, Pointe-Noire</div></div></div>
 <form class="panel form" id="contactForm" novalidate>
  <div class="two">${field('name',t(S.name),'text',{value:profile().name,attrs:'autocomplete="name"'})}${field('tel',t(S.tel),'tel',{value:profile().tel,attrs:'autocomplete="tel" inputmode="tel"'})}</div>
  ${field('topic',LANG==='en'?'Subject':'Objet','select',{options:[['info',['Demande d’information','Information request']],['devis',['Demande de devis','Quote request']],['reclam',['Réclamation','Complaint']],['partner',['Partenariat','Partnership']]].map(([v,l])=>`<option value="${v}">${t(l)}</option>`).join('')+D.branches.map(b=>`<option value="${b.n}">${b.n}</option>`).join('')})}
  ${field('msg',t(S.msg),'textarea')}
  <button class="btn btn-primary" type="submit">${I('wa')}${LANG==='en'?'Send via WhatsApp':'Envoyer par WhatsApp'}</button>
  <small style="color:var(--muted)">${LANG==='en'?'The form opens WhatsApp with your message ready to send. No data is stored on our servers.':'Le formulaire ouvre WhatsApp avec votre message prêt à envoyer. Aucune donnée n’est enregistrée sur nos serveurs.'}</small>
 </form></div></section>`}

R.groupe=()=>`${phead(t(S.group),LANG==='en'?'BAFOUANA EMPIRE is a Congolese company, trading as BJ MULTI SERVICES, bringing together six service businesses and aiming to grow across the African continent.':'BAFOUANA EMPIRE est une entreprise congolaise, au nom commercial BJ MULTI SERVICES, qui réunit six activités de services et vise un développement à l’échelle du continent africain.')}
<section class="section"><div class="wrap split">
 <div><h2>${LANG==='en'?'Our story':'Notre histoire'}</h2><p class="lead">${LANG==='en'?'The project began with one question: how can Congolese families find, close to home and at fair prices, the services they need every day? The BJ GAME lounge opened first, in Pointe-Noire, followed by the BJ MARKET depot in Fond Tié-Tié, then the other services, step by step. Each business is designed to be replicated in other Congolese cities, then in other African countries.':'Le projet est parti d’une question : comment offrir aux familles congolaises, près de chez elles et à des prix justes, les services dont elles ont besoin chaque jour ? La salle BJ GAME a ouvert la première, à Pointe-Noire, puis le dépôt BJ MARKET à Fond Tié-Tié, et les autres services suivent pas à pas. Chaque activité est pensée pour être reproduite dans d’autres villes du Congo, puis dans d’autres pays africains.'}</p>
</div>
 <img src="${IMG}logo-paysage.jpg" alt="Logo BAFOUANA EMPIRE — groupe de service" width="960" height="341" style="border-radius:20px;border:1px solid var(--line)">
</div></section>
<section class="section soft"><div class="wrap"><div class="feat">${[['heart',['Mission','Mission'],['Offrir des services de qualité, accessibles et fiables, qui répondent aux besoins quotidiens des familles et des entreprises.','Provide quality, accessible and reliable services that meet the daily needs of families and businesses.']],['arrow',['Vision','Vision'],['Bâtir un groupe multiservices de référence au Congo, autour de la grande distribution, puis s’implanter dans toute l’Afrique.','Build a leading multi-service group in the Congo, centred on retail, then establish it across Africa.']],['shield',['Valeurs','Values'],['Qualité, proximité, fiabilité, innovation, transparence.','Quality, proximity, reliability, innovation, transparency.']]].map(([i,a,b])=>`<div>${I(i)}<h3>${t(a)}</h3><p>${t(b)}</p></div>`).join('')}</div></div></section>
<section class="section"><div class="wrap split">
 <figure class="media" style="margin:0"><video autoplay muted loop playsinline preload="none" poster="${IMG}lion-debout.jpg"><source src="assets/video/lion-debout.mp4" type="video/mp4"></video></figure>
 <div><span class="eyebrow">${LANG==='en'?'A word from the founder':'Le mot du fondateur'}</span><h2>Josias BAFOUANA</h2><p class="lead">${LANG==='en'?'“My ambition is to build, from the Congo, a major African services group: meeting people’s daily needs, creating lasting jobs and value, and growing our presence across the whole of Africa.”':'« Mon ambition est de bâtir, depuis le Congo, un grand groupe africain de services : répondre aux besoins quotidiens des populations, créer des emplois durables et de la valeur, puis étendre notre présence à travers toute l’Afrique. »'}</p></div>
</div></section>
<section class="section soft"><div class="wrap"><h2>${LANG==='en'?'Leadership team':'Équipe dirigeante'}</h2><div class="team" style="margin-top:32px">${D.team.map(m=>`<article class="rv"><img src="${IMG}${m.img}" alt="${m.n}" loading="lazy" width="600" height="600"><div class="b"><h3>${m.n}</h3><p class="role">${t(m.r)}</p><p>${t(m.d)}</p></div></article>`).join('')}</div></div></section>`;

R.activites=()=>`${phead(t(S.acts),LANG==='en'?'Six businesses, one group. Choose a business to see its services, prices and how to order or book.':'Six activités, un seul groupe. Choisissez une activité pour voir ses services, ses tarifs et comment commander ou réserver.')}
<section class="section"><div class="wrap split rollup">
 <div class="rv"><span class="eyebrow">${LANG==='en'?'At a glance':'En un coup d’œil'}</span><h2>${LANG==='en'?'Six businesses at your service':'Nos 6 branches à votre service'}</h2>
  <p class="lead">${LANG==='en'?'Whether you come for your groceries, a game, a print job, a study project abroad, a delivery or a meal, you deal with the same group and the same standards.':'Que vous veniez pour vos courses, une partie de jeu, une impression, un projet d’études à l’étranger, une livraison ou un repas, vous êtes reçu par le même groupe, avec les mêmes exigences.'}</p>
  <ul class="blist">${D.branches.map(b=>`<li style="--c:${b.c}"><a href="${b.id}.html"><img src="${IMG}logo-${b.id}.jpg" alt="" width="44" height="44" loading="lazy"><span><b>${b.n}</b>${t(b.tag)}</span>${I('arrow')}</a></li>`).join('')}</ul></div>
 <figure class="rollup-fig rv"><img src="${IMG}rollup-accueil.jpg" alt="${LANG==='en'?'BAFOUANA EMPIRE roll-up banner presenting the six businesses':'Roll-up BAFOUANA EMPIRE présentant les six branches'}" width="640" height="1504" loading="lazy"><figcaption>${LANG==='en'?'Our reception roll-up banner — illustration':'Notre roll-up d’accueil — illustration'}</figcaption></figure>
</div></section>
<section class="section soft"><div class="wrap"><div class="grid g3">${D.branches.map(bcard).join('')}</div></div></section>`;

function branchPage(id){const b=br(id);
 const tbl=b.rows?`<div class="panel"><h2 style="font-size:24px">${t(S.tarifs)}</h2><table class="tarifs"><thead><tr><th>${t(S.service)}</th><th>${t(S.price)}</th></tr></thead><tbody>${b.rows.map(r=>`<tr><td>${t(r[0])}</td><td>${money(r[1])}</td></tr>`).join('')}</tbody></table>${b.note?`<p style="margin:16px 0 0;font-size:14px;color:var(--muted)">${t(b.note)}</p>`:''}</div>`:'';
 let extra='';
 if(id==='market')extra=`<section class="section soft" id="rayons"><div class="wrap"><h2>${LANG==='en'?'Our departments':'Nos rayons'}</h2><div class="grid g4" style="margin-top:24px">${D.cats.map(([k,l])=>`<a class="pcard" href="boutique.html?b=market&cat=${k}" style="text-decoration:none;color:inherit"><div class="img"><img src="${IMG}cat-${k}.jpg" alt="" loading="lazy" width="300" height="100"></div><div class="b"><h3>${t(l)}</h3>${D.fresh.includes(k)?`<span class="meta">${LANG==='en'?'Price of the day in store':'Prix du jour en magasin'}</span>`:''}</div></a>`).join('')}</div></div></section>
  <section class="section"><div class="wrap"><h2>${LANG==='en'?'Featured products':'Produits à la une'}</h2>${notice(t(S.indicative))}<div class="pgrid">${catalog().filter(x=>x.b==='market'&&x.f).map(pcard).join('')}</div><p style="margin-top:24px"><a class="btn btn-primary" href="boutique.html?b=market">${LANG==='en'?'All products':'Tous les produits'}</a></p></div></section>
  <section class="section soft"><div class="wrap split"><div><h2>${LANG==='en'?'Your supermarket in pictures':'Votre supermarché en images'}</h2><p class="lead">${LANG==='en'?'Groceries, fresh food, drinks, hygiene, home and baby: everything in one place.':'Épicerie, produits frais, boissons, hygiène, maison, bébé : tout au même endroit.'}</p></div><img src="${IMG}market-affiche.jpg" alt="${t(S.illus)} : BJ MARKET, ${LANG==='en'?'your local supermarket':'votre supermarché de proximité'}" loading="lazy" width="900" height="985" style="border-radius:20px"></div></section>`;
 if(id==='restaurant')extra=`<section class="section soft" id="menu"><div class="wrap"><h2>${LANG==='en'?'Our menu':'Notre menu'}</h2>${notice(t(S.indicative))}${D.menuCats.map(([k,l])=>`<h3 style="margin:32px 0 16px">${t(l)}</h3><div class="pgrid">${catalog().filter(x=>x.b==='restaurant'&&x.cat===k).map(pcard).join('')}</div>`).join('')}
  <div class="panel" style="margin-top:40px;display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between"><div><h3 style="margin:0">${LANG==='en'?'Book a table':'Réserver une table'}</h3><p style="margin:0;color:var(--muted)">${LANG==='en'?'Lunch and dinner, for 1 to 12 people.':'Midi et soir, de 1 à 12 personnes.'}</p></div><a class="btn btn-primary" href="reservation.html?s=resto-table">${I('cal')}${t(S.book)}</a></div></div></section>`;
 if(id==='delivery')extra=`<section class="section soft" id="course"><div class="wrap"><div class="split" style="align-items:start"><div><h2>${LANG==='en'?'Request a delivery':'Demander une course'}</h2><p class="lead">${LANG==='en'?'Groceries, a meal, a parcel or an errand: describe your request, we send you a quote before any purchase.':'Courses, repas, colis ou commission : décrivez votre besoin, nous vous envoyons un devis avant tout achat.'}</p>${notice(t(b.note),'info')}</div>
  <form class="panel form" id="courseForm" novalidate>
   ${field('type',LANG==='en'?'Type of delivery':'Type de livraison','select',{options:[['Courses',['Courses','Groceries']],['Repas',['Repas','Meal']],['Colis',['Colis','Parcel']],['Commission',['Course à la demande','Errand']]].map(([v,l])=>`<option value="${v}">${t(l)}</option>`).join('')})}
   <div class="two">${field('from',LANG==='en'?'Pick-up address':'Adresse de retrait','text',{attrs:'autocomplete="off"'})}${field('to',LANG==='en'?'Delivery address':'Adresse de livraison','text',{attrs:'autocomplete="street-address"',value:profile().addr})}</div>
   ${field('zone',LANG==='en'?'Delivery zone':'Zone de livraison','select',{options:b.rows.slice(0,3).map((r,i)=>`<option value="${i}">${t(r[0])} — ${money(r[1])}</option>`).join('')})}
   ${field('what',LANG==='en'?'What should we deliver?':'Que faut-il livrer ?','textarea')}
   <div class="two">${field('name',t(S.name),'text',{value:profile().name})}${field('tel',t(S.tel),'tel',{value:profile().tel,attrs:'inputmode="tel"'})}</div>
   <p style="margin:0;font-weight:600" id="estimate"></p>
   <button class="btn btn-primary" type="submit">${I('truck')}${LANG==='en'?'Send my request':'Envoyer ma demande'}</button></form></div><div id="courseDone"></div></div></section>`;
 if(id==='secretary'||id==='travel')extra=`<section class="section soft" id="devis"><div class="wrap split" style="align-items:start"><div><h2>${id==='travel'?(LANG==='en'?'Travel or study request':'Demande de voyage ou d’études'):(LANG==='en'?'Request a quote':'Demander un devis')}</h2><p class="lead">${id==='travel'?(LANG==='en'?'Tell us about your plans: we reply with a personalised proposal.':'Parlez-nous de votre projet : nous vous répondons avec une proposition personnalisée.'):(LANG==='en'?'Large print runs, training, typing work: describe your need and we send you a price.':'Gros tirages, formation, travaux de saisie : décrivez votre besoin et nous vous envoyons un prix.')}</p>
  ${id==='travel'?`<h3 style="margin-top:24px">${LANG==='en'?'Destinations we know well':'Destinations que nous connaissons bien'}</h3><ul class="tick" style="--c:${b.c}"><li>${LANG==='en'?'France — Campus France / Études en France':'France — Campus France / Études en France'}</li><li>${LANG==='en'?'Belgium and Canada — guidance and file review':'Belgique et Canada — orientation et relecture de dossier'}</li><li>${LANG==='en'?'Flights and insurance to all destinations, on quotation':'Billets et assurance vers toutes destinations, sur devis'}</li></ul>`:''}</div>
  <form class="panel form" id="quoteForm" data-b="${id}" novalidate>
   ${id==='travel'?`<div class="two">${field('dest',LANG==='en'?'Destination':'Destination')}${field('when',LANG==='en'?'Planned date':'Date prévue','month',{req:false})}</div>${field('obj',LANG==='en'?'Purpose':'Objet','select',{options:[['Études',['Études (Campus France)','Studies (Campus France)']],['Billet',['Billet d’avion','Flight ticket']],['Visa',['Dossier de visa','Visa file']],['Autre',['Autre','Other']]].map(([v,l])=>`<option value="${v}">${t(l)}</option>`).join('')})}`:field('obj',LANG==='en'?'Service':'Prestation','select',{options:b.rows.map(r=>`<option>${esc(t(r[0]))}</option>`).join('')})}
   ${field('msg',LANG==='en'?'Details':'Précisions','textarea')}
   <div class="two">${field('name',t(S.name),'text',{value:profile().name})}${field('tel',t(S.tel),'tel',{value:profile().tel,attrs:'inputmode="tel"'})}</div>
   <button class="btn btn-primary" type="submit">${I('wa')}${t(S.send)}</button></form></div></section>`;

 return `<section class="bhero" style="--c:${b.hex}"><img class="bg" src="${IMG}${id}.jpg" alt="" aria-hidden="true"><div class="wrap"><div>
  <img class="blogo" src="${IMG}logo-${id}.jpg" alt="Logo ${b.n}" width="120" height="120"><br><span class="pill">${t(b.status)}</span><h1>${b.n}</h1><p>${t(b.intro)}</p>
  <div class="ctas"><a class="btn btn-light" href="${b.cta}">${t(b.ctaL)}</a><a class="btn btn-outline-light" href="${wa(b.wa,(LANG==='en'?'Hello '+b.n+', ':'Bonjour '+b.n+', ')+(LANG==='en'?'I would like some information.':'je voudrais des informations.'))}" target="_blank" rel="noopener">${I('wa')}WhatsApp</a></div></div>
  <img class="shot" src="${IMG}${id}.jpg" alt="${t(S.illus)} ${b.n}" width="900" height="560"></div></section>
 <section class="section" style="--c:${b.c}"><div class="wrap split" style="align-items:start">
  <div><h2>${t(S.offer)}</h2><ul class="tick">${b.list.map(l=>`<li>${t(l)}</li>`).join('')}</ul>
   <div class="info-row"><div>${I('clock')}${t(b.hours)}</div><div>${I('pin')}${t(b.place)}</div></div>
   ${id!=='travel'&&id!=='delivery'?`<p style="font-size:13px;color:var(--muted);margin-top:12px">${LANG==='en'?'Opening hours proposed, to be confirmed at opening.':'Horaires proposés, à confirmer à l’ouverture.'}</p>`:''}</div>
  ${tbl||`<div class="panel"><h2 style="font-size:24px">${LANG==='en'?'How to order':'Comment commander'}</h2><ol style="padding-left:20px;margin:0;display:grid;gap:10px;color:var(--text)"><li>${LANG==='en'?'Add items to your basket.':'Ajoutez les articles au panier.'}</li><li>${LANG==='en'?'Choose collection or delivery.':'Choisissez le retrait ou la livraison.'}</li><li>${LANG==='en'?'Send your order: our team confirms by WhatsApp.':'Envoyez votre commande : notre équipe confirme sur WhatsApp.'}</li><li>${LANG==='en'?'Pay in cash or mobile money on delivery.':'Payez en espèces ou mobile money à la réception.'}</li></ol></div>`}
 </div></section>${extra}`}
['market','game','secretary','travel','delivery','restaurant'].forEach(id=>R[id]=()=>branchPage(id));

R.boutique=()=>{const tab=param('b')||'market';return `${phead(t(S.shop),LANG==='en'?'BJ MARKET products, the BJ RESTAURANT menu and the services of the group, in one catalogue.':'Les produits BJ MARKET, le menu BJ RESTAURANT et les services du groupe, dans un seul catalogue.')}
<section class="section" style="padding-top:32px"><div class="wrap">
 <div class="tabs" role="tablist">${[['market','BJ MARKET'],['restaurant','BJ RESTAURANT'],['svc',['Services','Services']]].map(([k,l])=>`<button role="tab" data-tab="${k}" aria-selected="${tab===k}">${t(l)}</button>`).join('')}</div>
 <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:end"><label style="flex:1;min-width:220px">${t(S.search)}<input type="search" id="fq" placeholder="${LANG==='en'?'e.g. rice, oil, chicken…':'ex. riz, huile, poulet…'}" value="${esc(param('q')||'')}"></label>
 <label style="width:220px">${LANG==='en'?'Sort by':'Trier par'}<select id="fsort"><option value="">${LANG==='en'?'Relevance':'Pertinence'}</option><option value="pa">${LANG==='en'?'Price: low to high':'Prix croissant'}</option><option value="pd">${LANG==='en'?'Price: high to low':'Prix décroissant'}</option><option value="n">${LANG==='en'?'Name':'Nom'}</option></select></label></div>
 <div class="chips" id="fcats"></div>
 <div id="fnote"></div><div class="pgrid" id="flist"><div class="skel"></div><div class="skel"></div><div class="skel"></div></div>
</div></section>`};

R.reservation=()=>{const sel=param('s')||'';const groups=['game','secretary','travel','restaurant'];return `${phead(t(S.book),LANG==='en'?'Book a console, an appointment or a table. Your request is confirmed by our team.':'Réservez un poste de jeu, un rendez-vous ou une table. Votre demande est confirmée par notre équipe.')}
<section class="section" style="padding-top:40px"><div class="wrap cart">
 <form class="panel form" id="bookForm" novalidate>
  ${field('svc',LANG==='en'?'Service':'Prestation','select',{options:groups.map(g=>`<optgroup label="${br(g).n}">${D.book.filter(x=>x[1]===g).map(x=>`<option value="${x[0]}" ${x[0]===sel?'selected':''}>${esc(t(x[2]))}</option>`).join('')}</optgroup>`).join('')})}
  <div class="two">${field('date','Date','date',{attrs:`min="${new Date().toISOString().slice(0,10)}"`})}<div id="ppl"></div></div>
  <fieldset style="border:0;padding:0;margin:0"><legend style="font-weight:600;font-size:14px;margin-bottom:8px;color:var(--ink)">${LANG==='en'?'Time slot':'Créneau'}</legend><div class="chips" id="slots" style="margin:0"></div><span class="err" id="slot-e"></span></fieldset>
  <div class="two">${field('name',t(S.name),'text',{value:profile().name,attrs:'autocomplete="name"'})}${field('tel',t(S.tel),'tel',{value:profile().tel,attrs:'autocomplete="tel" inputmode="tel"'})}</div>
  ${field('note',LANG==='en'?'Note':'Remarque','textarea',{req:false})}
  <button class="btn btn-primary" type="submit">${I('cal')}${LANG==='en'?'Request this booking':'Demander cette réservation'}</button>
 </form>
 <aside><div class="panel">${notice(LANG==='en'?'Your booking is <b>pending</b> until our team confirms it by WhatsApp or phone. Real-time availability and automatic protection against double bookings will arrive with the customer area.':'Votre réservation reste <b>en attente</b> jusqu’à la confirmation de notre équipe par WhatsApp ou téléphone. La disponibilité en temps réel et le blocage automatique des doubles réservations arriveront avec l’espace client.','info')}<h3>${LANG==='en'?'Cancel or change':'Annuler ou modifier'}</h3><p style="color:var(--muted)">${LANG==='en'?'From “My account”, or by sending us a WhatsApp message with your booking number.':'Depuis « Mon espace », ou par un message WhatsApp avec votre numéro de réservation.'}</p></div><div id="bookDone" style="margin-top:16px"></div></aside>
</div></section>`};

R.panier=()=>`${phead(t(S.cart),'')}<section class="section" style="padding-top:32px"><div class="wrap" id="cartWrap"></div></section>`;
function renderCart(){const w=$('#cartWrap');if(!w)return;const c=getCart();
 if(!c.length){w.innerHTML=`<div class="empty">${I('bag')}<h2 style="font-size:24px">${LANG==='en'?'Your basket is empty':'Votre panier est vide'}</h2><p>${LANG==='en'?'Browse BJ MARKET products or the BJ RESTAURANT menu.':'Parcourez les produits BJ MARKET ou le menu BJ RESTAURANT.'}</p><a class="btn btn-primary" href="boutique.html">${t(S.shop)}</a></div>`;return}
 const sub=c.reduce((a,l)=>a+item(l.id).p*l.q,0),pf=profile();
 w.innerHTML=`<div class="cart"><div><div class="panel"><h2 style="font-size:22px">${LANG==='en'?'Your items':'Vos articles'}</h2>${c.map(l=>{const x=item(l.id);return `<div class="line"><img src="${x.img}" alt="" width="64" height="64"><div><h4>${esc(t(x.n))}</h4><small>${br(x.b).n} · ${money(x.p)}</small><br><div class="qty"><button data-q="-1" data-id="${l.id}" aria-label="−">−</button><span>${l.q}</span><button data-q="1" data-id="${l.id}" aria-label="+">+</button></div></div><div style="text-align:right"><b>${money(x.p*l.q)}</b><br><button class="rm" data-rm="${l.id}">${LANG==='en'?'Remove':'Retirer'}</button></div></div>`}).join('')}</div>
  <form class="panel form" id="orderForm" style="margin-top:24px" novalidate><h2 style="font-size:22px;margin:0">${LANG==='en'?'Your details':'Vos coordonnées'}</h2>
   <div class="two">${field('name',t(S.name),'text',{value:pf.name,attrs:'autocomplete="name"'})}${field('tel',t(S.tel),'tel',{value:pf.tel,attrs:'autocomplete="tel" inputmode="tel"'})}</div>
   <fieldset style="border:0;padding:0;margin:0"><legend style="font-weight:600;font-size:14px;margin-bottom:8px">${LANG==='en'?'Collection or delivery':'Retrait ou livraison'}</legend><div class="radios">
    <label><input type="radio" name="mode" value="retrait" checked><span>${LANG==='en'?'Collect at BJ MARKET (Fond Tié-Tié)':'Retrait au dépôt BJ MARKET (Fond Tié-Tié)'}<small>${t(S.free)}</small></span></label>
    ${br('delivery').rows.slice(0,3).map((r,i)=>`<label><input type="radio" name="mode" value="z${i}"><span>${LANG==='en'?'BJ DELIVERY':'Livraison BJ DELIVERY'} — ${t(r[0])}<small>${money(r[1])} · ${t(S.soon)}</small></span></label>`).join('')}</div></fieldset>
   <div id="addrBox" hidden>${field('addr',LANG==='en'?'Delivery address and landmarks':'Adresse de livraison et repères','text',{value:pf.addr,req:false,attrs:'autocomplete="street-address"'})}</div>
   <fieldset style="border:0;padding:0;margin:0"><legend style="font-weight:600;font-size:14px;margin-bottom:8px">${LANG==='en'?'Payment':'Paiement'}</legend><div class="radios">
    <label><input type="radio" name="pay" value="cash" checked><span>${LANG==='en'?'Cash on delivery or collection':'Espèces à la livraison ou au retrait'}</span></label>
    <label><input type="radio" name="pay" value="momo"><span>${LANG==='en'?'Mobile money on delivery (MTN, Airtel)':'Mobile money à la réception (MTN, Airtel)'}<small>${LANG==='en'?'Our team sends you the number to pay once your order is confirmed.':'Notre équipe vous envoie le numéro de paiement après confirmation.'}</small></span></label>
    <label class="off"><input type="radio" name="pay" value="online" disabled><span>${LANG==='en'?'Online payment (mobile money, Visa, Mastercard)':'Paiement en ligne (mobile money, Visa, Mastercard)'}<small>${t(S.soon)} — ${LANG==='en'?'being set up with an authorised provider.':'en cours de configuration avec un prestataire agréé.'}</small></span></label></div></fieldset>
   ${field('note',LANG==='en'?'Note for our team':'Remarque pour notre équipe','textarea',{req:false})}
  </form></div>
  <aside class="sum panel"><h2 style="font-size:22px">${LANG==='en'?'Summary':'Récapitulatif'}</h2><dl><dt>${LANG==='en'?'Subtotal':'Sous-total'}</dt><dd id="sSub">${money(sub)}</dd><dt>${LANG==='en'?'Delivery':'Livraison'}</dt><dd id="sDel"></dd><dt class="tot">Total</dt><dd class="tot" id="sTot"></dd></dl>
   <p style="font-size:13px;color:var(--muted)">${t(S.indicative)} ${LANG==='en'?'Availability is checked by our team before confirmation.':'La disponibilité est vérifiée par notre équipe avant confirmation.'}</p>
   <button class="btn btn-primary" style="width:100%" form="orderForm" type="submit">${LANG==='en'?'Place my order':'Valider ma commande'}</button>
   <p style="font-size:13px;color:var(--muted);margin-top:12px">${LANG==='en'?'By ordering you accept our':'En commandant, vous acceptez nos'} <a href="conditions.html">${t(S.terms).toLowerCase()}</a>.</p></aside></div><div id="orderDone" style="margin-top:24px"></div>`;
 const upd=()=>{const m=$('input[name=mode]:checked').value;const z=m==='retrait'?0:br('delivery').rows[+m.slice(1)][1];const fee=m!=='retrait'&&m==='z0'&&false?0:(m!=='retrait'&&c.some(l=>item(l.id).b==='market')&&c.filter(l=>item(l.id).b==='market').reduce((a,l)=>a+item(l.id).p*l.q,0)>=50000)?0:z;
  $('#sDel').textContent=m==='retrait'?t(S.free):fee===0?(LANG==='en'?'Free':'Offerte'):money(fee);$('#sTot').textContent=money(sub+fee);$('#addrBox').hidden=m==='retrait';$('#f-addr').required=m!=='retrait';return fee};
 upd();$$('input[name=mode]').forEach(r=>r.onchange=upd);
 $('#orderForm').onsubmit=e=>{e.preventDefault();const f=e.target;if(!validate(f))return;const fee=upd(),d=Object.fromEntries(new FormData(f)),id=oid('BJ');
  const lines=c.map(l=>{const x=item(l.id);return `• ${l.q} × ${t(x.n)} (${br(x.b).n}) — ${money(x.p*l.q)}`});
  const modeT=d.mode==='retrait'?(LANG==='en'?'Collection at BJ MARKET':'Retrait au dépôt BJ MARKET'):(LANG==='en'?'Delivery ':'Livraison ')+t(br('delivery').rows[+d.mode.slice(1)][0])+' — '+(d.addr||'');
  const payT={cash:LANG==='en'?'Cash':'Espèces',momo:'Mobile money'}[d.pay];
  const msg=`${LANG==='en'?'New order':'Nouvelle commande'} ${id}\n\n${lines.join('\n')}\n\n${LANG==='en'?'Subtotal':'Sous-total'} : ${money(sub)}\n${LANG==='en'?'Delivery':'Livraison'} : ${money(fee)}\nTotal : ${money(sub+fee)}\n\n${LANG==='en'?'Mode':'Mode'} : ${modeT}\n${LANG==='en'?'Payment':'Paiement'} : ${payT}\n${LANG==='en'?'Name':'Nom'} : ${d.name}\nTél : ${d.tel}${d.note?'\n'+(LANG==='en'?'Note':'Remarque')+' : '+d.note:''}`;
  const o=store.get('bj_orders',[]);o.unshift({id,date:new Date().toISOString(),lines:c.map(l=>({n:item(l.id).n,q:l.q,p:item(l.id).p})),sub,fee,mode:modeT,pay:payT,st:'pending'});store.set('bj_orders',o);
  store.set('bj_profile',{...profile(),name:d.name,tel:d.tel,addr:d.addr||profile().addr});setCart([]);
  w.innerHTML=sendPanel((LANG==='en'?'Order ':'Commande ')+id,LANG==='en'?'Your order is saved on this device with the status “awaiting confirmation”.':'Votre commande est enregistrée sur cet appareil avec le statut « en attente de confirmation ».',wa('CG',msg));scrollTo(0,0)};
}

R.compte=()=>`${phead(t(S.account),LANG==='en'?'Your orders, bookings and details saved on this device.':'Vos commandes, réservations et informations enregistrées sur cet appareil.')}
<section class="section" style="padding-top:32px"><div class="wrap">
 ${notice(LANG==='en'?'The full customer area (secure login, password recovery, invoices, real-time tracking, notifications) is being set up. Until then, this page shows what is saved <b>on this device only</b>.':'L’espace client complet (connexion sécurisée, mot de passe oublié, factures, suivi en temps réel, notifications) est en cours de configuration. En attendant, cette page affiche ce qui est enregistré <b>sur cet appareil uniquement</b>.','info')}
 <div class="tabs" role="tablist">${[['orders',['Mes commandes','My orders']],['books',['Mes réservations','My bookings']],['me',['Mes informations','My details']]].map(([k,l],i)=>`<button role="tab" data-acc="${k}" aria-selected="${i===0}">${t(l)}</button>`).join('')}</div><div id="accBody"></div>
</div></section>`;
function renderAcc(k){const b=$('#accBody');const fd=s=>new Date(s).toLocaleString(LANG==='en'?'en-GB':'fr-FR',{dateStyle:'medium',timeStyle:'short'});
 const st=s=>`<span class="st ${s==='ok'?'ok':''}">${s==='ok'?(LANG==='en'?'Confirmed':'Confirmée'):s==='cancel'?(LANG==='en'?'Cancelled':'Annulée'):t(S.pending)}</span>`;
 if(k==='orders'){const o=store.get('bj_orders',[]);b.innerHTML=o.length?o.map(x=>`<div class="record"><header><b>${esc(x.id)}</b>${st(x.st)}</header><small style="color:var(--muted)">${fd(x.date)} · ${esc(x.mode)} · ${esc(x.pay)}</small><div>${x.lines.map(l=>`${l.q} × ${esc(t(l.n))}`).join(' · ')}</div><b>Total : ${money(x.sub+x.fee)}</b><div><a class="link" href="${wa('CG',(LANG==='en'?'Hello, I would like to track my order ':'Bonjour, je voudrais suivre ma commande ')+x.id)}" target="_blank" rel="noopener">${LANG==='en'?'Track this order on WhatsApp':'Suivre cette commande sur WhatsApp'} ${I('arrow')}</a></div></div>`).join(''):`<div class="empty">${I('bag')}<p>${LANG==='en'?'No orders on this device yet.':'Aucune commande sur cet appareil pour le moment.'}</p><a class="btn btn-primary" href="boutique.html">${t(S.shop)}</a></div>`}
 if(k==='books'){const o=store.get('bj_bookings',[]);b.innerHTML=o.length?o.map((x,i)=>`<div class="record"><header><b>${esc(x.id)} — ${esc(t(x.n))}</b>${st(x.st)}</header><small style="color:var(--muted)">${esc(x.date)} · ${esc(x.slot)}${x.ppl?' · '+x.ppl+(LANG==='en'?' people':' pers.'):''}</small>${x.st!=='cancel'?`<div><a class="link" data-cancel="${i}" href="${wa(x.num,(LANG==='en'?'Hello, I would like to cancel booking ':'Bonjour, je souhaite annuler la réservation ')+x.id)}" target="_blank" rel="noopener">${LANG==='en'?'Cancel via WhatsApp':'Annuler par WhatsApp'} ${I('arrow')}</a></div>`:''}</div>`).join(''):`<div class="empty">${I('cal')}<p>${LANG==='en'?'No bookings on this device yet.':'Aucune réservation sur cet appareil pour le moment.'}</p><a class="btn btn-primary" href="reservation.html">${t(S.book)}</a></div>`;
  $$('[data-cancel]',b).forEach(a=>a.addEventListener('click',()=>{const o=store.get('bj_bookings',[]);o[+a.dataset.cancel].st='cancel';store.set('bj_bookings',o);setTimeout(()=>renderAcc('books'),300)}))}
 if(k==='me'){const p=profile();b.innerHTML=`<form class="panel form" id="meForm" style="max-width:640px" novalidate>${field('name',t(S.name),'text',{value:p.name,req:false,attrs:'autocomplete="name"'})}${field('tel',t(S.tel),'tel',{value:p.tel,req:false,attrs:'autocomplete="tel"'})}${field('addr',LANG==='en'?'Usual delivery address':'Adresse de livraison habituelle','text',{value:p.addr,req:false,attrs:'autocomplete="street-address"'})}<div style="display:flex;gap:12px;flex-wrap:wrap"><button class="btn btn-primary" type="submit">${LANG==='en'?'Save on this device':'Enregistrer sur cet appareil'}</button><button class="btn btn-ghost" type="button" id="wipe">${LANG==='en'?'Delete my data from this device':'Effacer mes données de cet appareil'}</button></div></form>`;
  $('#meForm').onsubmit=e=>{e.preventDefault();if(!validate(e.target))return;store.set('bj_profile',Object.fromEntries(new FormData(e.target)));toast(LANG==='en'?'Saved':'Enregistré')};
  $('#wipe').onclick=()=>{if(!confirm(LANG==='en'?'Delete your details, orders and bookings from this device?':'Effacer vos informations, commandes et réservations de cet appareil ?'))return;['bj_profile','bj_orders','bj_bookings','bj_cart'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});badge();renderAcc('me');toast(LANG==='en'?'Deleted':'Effacé')}}
 $$('[data-acc]').forEach(x=>x.setAttribute('aria-selected',x.dataset.acc===k))}

R.contact=()=>`${phead(t(S.contact),LANG==='en'?'Our teams answer you on WhatsApp and by phone.':'Nos équipes vous répondent sur WhatsApp et par téléphone.')}${contactBlock(false)}`;
R.faq=()=>`${phead(LANG==='en'?'Frequently asked questions':'Questions fréquentes','',t(S.faq))}<section class="section" style="padding-top:40px"><div class="wrap legal">${D.faq.map(([q,a])=>`<details><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join('')}<p style="margin-top:32px">${LANG==='en'?'Another question?':'Une autre question ?'} <a href="contact.html">${t(S.contact)}</a></p></div></section>`;

const LG={
 'mentions-legales':[S.legalN,[
  [['Éditeur du site','Site publisher'],['BAFOUANA EMPIRE, entreprise individuelle de droit congolais, nom commercial BJ MULTI SERVICES, en cours d’immatriculation auprès de l’ACPCE de Pointe-Noire. Numéro RCCM : à compléter. NIU : à compléter. Siège : Pointe-Noire, République du Congo.','BAFOUANA EMPIRE, sole proprietorship under Congolese law, trading as BJ MULTI SERVICES, registration in progress with ACPCE Pointe-Noire. RCCM number: to be added. NIU: to be added. Registered office: Pointe-Noire, Republic of the Congo.']],
  [['Directeur de la publication','Publication director'],['Josias BAFOUANA, fondateur.','Josias BAFOUANA, founder.']],
  [['Contact','Contact'],['Téléphone / WhatsApp : +242 06 496 23 55 (Congo), +33 7 58 10 70 43 (France).','Phone / WhatsApp: +242 06 496 23 55 (Congo), +33 7 58 10 70 43 (France).']],
  [['Hébergement','Hosting'],['GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.','GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA.']],
  [['Propriété intellectuelle','Intellectual property'],['Les logos BAFOUANA EMPIRE et BJ, les textes et les visuels du site appartiennent à BAFOUANA EMPIRE. Les images marquées « Illustration » sont des créations visuelles et ne représentent pas nos locaux ou nos équipes réels.','The BAFOUANA EMPIRE and BJ logos, texts and visuals belong to BAFOUANA EMPIRE. Images marked “Illustration” are visual creations and do not show our actual premises or staff.']]]],
 'confidentialite':[S.privacy,[
  [['Données collectées','Data collected'],['Lorsque vous passez une commande, une réservation ou une demande, vous indiquez votre nom, votre téléphone, éventuellement votre adresse et votre message. Ces informations sont envoyées à notre équipe par WhatsApp, à votre initiative.','When you place an order, a booking or a request, you provide your name, phone number, possibly your address and your message. This information is sent to our team via WhatsApp, at your initiative.']],
  [['Stockage sur votre appareil','Storage on your device'],['Votre panier, vos commandes, vos réservations et vos coordonnées sont enregistrés dans le stockage local de votre navigateur, uniquement sur votre appareil. Vous pouvez les effacer à tout moment depuis « Mon espace ». Le site n’utilise ni cookies publicitaires ni outil de mesure d’audience.','Your basket, orders, bookings and details are saved in your browser’s local storage, on your device only. You can delete them at any time from “My account”. The site uses no advertising cookies and no analytics.']],
  [['Finalités et durée','Purpose and retention'],['Vos données servent uniquement à traiter vos commandes, réservations et demandes. Elles sont conservées par notre équipe le temps nécessaire à ce traitement et au suivi client.','Your data is used only to process your orders, bookings and requests, and kept by our team for as long as needed for that and for customer follow-up.']],
  [['Vos droits','Your rights'],['Conformément à la loi congolaise n° 29-2019 du 10 octobre 2019 portant protection des données à caractère personnel, vous pouvez demander l’accès, la rectification ou la suppression de vos données en nous écrivant sur WhatsApp. Les clients situés dans l’Union européenne disposent en outre des droits prévus par le RGPD.','Under Congolese Law No. 29-2019 of 10 October 2019 on personal data protection, you can request access to, correction or deletion of your data by messaging us on WhatsApp. Customers in the European Union also have the rights provided by the GDPR.']],
  [['Services tiers','Third-party services'],['WhatsApp (Meta) traite les messages que vous nous envoyez selon sa propre politique de confidentialité. Les polices de caractères sont chargées depuis Google Fonts.','WhatsApp (Meta) processes the messages you send us under its own privacy policy. Fonts are loaded from Google Fonts.']]]],
 'conditions':[S.terms,[
  [['Objet','Scope'],['Les présentes conditions s’appliquent aux commandes et réservations passées sur ce site auprès des activités de BAFOUANA EMPIRE (BJ MULTI SERVICES).','These terms apply to orders and bookings made on this site with the businesses of BAFOUANA EMPIRE (BJ MULTI SERVICES).']],
  [['Prix','Prices'],['Les prix sont en francs CFA (XAF). Avant l’ouverture, les prix BJ MARKET et BJ RESTAURANT sont indicatifs. Le prix confirmé par notre équipe avant la livraison ou le retrait fait foi.','Prices are in CFA francs (XAF). Before opening, BJ MARKET and BJ RESTAURANT prices are indicative. The price confirmed by our team before delivery or collection applies.']],
  [['Commande','Ordering'],['La commande n’est ferme qu’après confirmation de notre équipe (disponibilité, total, délai). Sans confirmation, aucune somme n’est due.','An order is only binding once our team confirms it (availability, total, timing). Without confirmation, nothing is owed.']],
  [['Paiement','Payment'],['Paiement en espèces ou par mobile money à la livraison ou au retrait. Un acompte par mobile money peut être demandé au-delà de 20 000 F. Le paiement en ligne n’est pas encore actif.','Payment in cash or by mobile money on delivery or collection. A mobile money deposit may be requested above 20,000 F. Online payment is not active yet.']],
  [['Livraison','Delivery'],['Dès son lancement, BJ DELIVERY livre selon trois zones tarifaires. Le livreur vous appelle au départ et à l’arrivée. Vérifiez votre colis à la réception.','From its launch, BJ DELIVERY delivers in three price zones. The rider calls you on departure and arrival. Please check your parcel on receipt.']],
  [['Réservations et annulation','Bookings and cancellation'],['Une réservation est confirmée par notre équipe. Vous pouvez l’annuler gratuitement en nous prévenant au moins 2 heures avant le créneau.','A booking is confirmed by our team. You can cancel free of charge with at least 2 hours’ notice.']],
  [['BJ TRAVEL','BJ TRAVEL'],['BJ TRAVEL fournit un accompagnement. L’admission dans un établissement et la délivrance d’un visa relèvent exclusivement des établissements et des autorités consulaires : aucun résultat n’est garanti.','BJ TRAVEL provides support. Admission and visa decisions belong exclusively to the institutions and consular authorities: no outcome is guaranteed.']],
  [['Réclamations','Complaints'],['Pour toute réclamation, contactez-nous sur WhatsApp au +242 06 496 23 55 avec votre numéro de commande.','For any complaint, contact us on WhatsApp at +242 06 496 23 55 with your order number.']]]]
};
Object.keys(LG).forEach(k=>R[k]=()=>{const [ti,sec]=LG[k];return `${phead(t(ti),'')}<section class="section" style="padding-top:40px"><div class="wrap legal">${notice(t(S.draft))}${sec.map(([h,p])=>`<h2>${t(h)}</h2><p>${t(p)}</p>`).join('')}<p style="color:var(--muted);font-size:14px;margin-top:40px">${LANG==='en'?'Last updated: December 2026.':'Dernière mise à jour : décembre 2026.'}</p></div></section>`});

/* ---------- Comportements ---------- */
function bindCommon(){
 $$('[data-lang]').forEach(b=>b.onclick=()=>{LANG=b.dataset.lang;store.set('bj_lang',LANG);render()});
 const burger=$('#burger'),nav=$('#mainnav');burger.onclick=()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.innerHTML=I(o?'x':'menu');document.body.style.overflow=o?'hidden':''};
 $$('.dd').forEach(d=>{const b=$('button',d);b.onclick=e=>{e.stopPropagation();const o=d.classList.toggle('open');b.setAttribute('aria-expanded',o)};d.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover) and (min-width:1041px)').matches){d.classList.add('open');b.setAttribute('aria-expanded',true)}});d.addEventListener('mouseleave',()=>{if(matchMedia('(min-width:1041px)').matches){d.classList.remove('open');b.setAttribute('aria-expanded',false)}})});
 document.addEventListener('click',e=>{if(!e.target.closest('.dd'))$$('.dd.open').forEach(d=>{d.classList.remove('open');$('button',d).setAttribute('aria-expanded',false)})});
 const sp=$('#searchPanel'),q=$('#q');$('#openSearch').onclick=()=>{sp.classList.add('open');q.value='';doSearch('');q.focus()};
 sp.onclick=e=>{if(e.target===sp)sp.classList.remove('open')};q.oninput=()=>doSearch(q.value);
 document.onkeydown=e=>{if(e.key==='Escape'){sp.classList.remove('open');$$('.dd.open').forEach(d=>d.classList.remove('open'))}if((e.key==='/'&&!/input|textarea|select/i.test(e.target.tagName))){e.preventDefault();$('#openSearch').click()}};
 document.body.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a)addToCart(a.dataset.add,a)});
 const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -60px'}):null;
 $$('.rv').forEach(el=>io?io.observe(el):el.classList.add('in'));
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)$$('video').forEach(v=>{v.removeAttribute('autoplay');v.pause()});
 const cf=$('#contactForm');if(cf)cf.onsubmit=e=>{e.preventDefault();if(!validate(cf))return;const d=Object.fromEntries(new FormData(cf));store.set('bj_profile',{...profile(),name:d.name,tel:d.tel});window.open(wa('CG',`${LANG==='en'?'Hello BJ MULTI SERVICES':'Bonjour BJ MULTI SERVICES'}\n${LANG==='en'?'Subject':'Objet'} : ${cf.topic.options[cf.topic.selectedIndex].text}\n\n${d.msg}\n\n${d.name} — ${d.tel}`),'_blank','noopener')};
 badge();
}
function doSearch(v){const r=$('#qres');v=v.trim().toLowerCase();const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const n=norm(v);
 const idx=[...D.branches.map(b=>({l:b.n+' — '+t(b.tag),h:b.id+'.html',k:t(S.acts)})),...catalog().map(x=>({l:t(x.n),h:x.b==='restaurant'?'restaurant.html#menu':'boutique.html?b=market&q='+encodeURIComponent(t(x.n)),k:br(x.b).n+' · '+money(x.p)})),...svcAll().map(s=>({l:t(s.n),h:s.b+'.html',k:br(s.b).n+' · '+money(s.p)})),...[['faq.html',S.faq],['contact.html',S.contact],['reservation.html',S.book],['groupe.html',S.group],['compte.html',S.account],['conditions.html',S.terms]].map(([h,l])=>({l:t(l),h,k:'Page'}))];
 const res=n?idx.filter(x=>norm(x.l+' '+x.k).includes(n)).slice(0,12):idx.slice(0,6);
 r.innerHTML=res.length?res.map(x=>`<a href="${x.h}"><span>${esc(x.l)}</span><small>${esc(x.k)}</small></a>`).join(''):`<p>${t(S.noRes)}</p>`}

const after={
 home(){const box=$('#pop');const show=f=>{let items;if(f==='svc')items=svcAll().filter(s=>s.i<2).slice(0,8).map(scard);else if(f==='all'){const c=catalog().filter(x=>x.f);items=[...c.filter(x=>x.b==='market').slice(0,4),...c.filter(x=>x.b==='restaurant').slice(0,2)].map(pcard).concat(svcAll().filter(s=>s.i===1&&['game','travel'].includes(s.b)).map(scard))}else items=catalog().filter(x=>x.f&&x.b===f).map(pcard);box.innerHTML=items.slice(0,8).join('')};show('all');$$('[data-f]').forEach(c=>c.onclick=()=>{$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===c));show(c.dataset.f)})},
 boutique(){let tab=param('b')||'market',cat=param('cat')||'';const list=$('#flist'),cats=$('#fcats'),note=$('#fnote');
  const draw=()=>{const q=$('#fq').value.trim().toLowerCase(),so=$('#fsort').value;let items,cl;
   if(tab==='svc'){cl=D.branches.filter(b=>b.rows).map(b=>[b.id,b.n]);items=svcAll().filter(s=>!cat||s.b===cat).filter(s=>!q||t(s.n).toLowerCase().includes(q));note.innerHTML=notice(LANG==='en'?'Services are booked or requested, not added to the basket.':'Les services se réservent ou se demandent : ils ne s’ajoutent pas au panier.','info')}
   else{cl=tab==='market'?D.cats.filter(([k])=>!D.fresh.includes(k)).map(([k,l])=>[k,t(l)]):D.menuCats.map(([k,l])=>[k,t(l)]);items=catalog().filter(x=>x.b===tab&&(!cat||x.cat===cat)&&(!q||t(x.n).toLowerCase().includes(q)));note.innerHTML=notice(t(S.indicative)+(tab==='market'?(LANG==='en'?' Fresh food, meat, fish, home, electronics and fashion: prices of the day in store.':' Produits frais, boucherie, maison, électronique et mode : prix du jour en magasin.'):''))}
   if(so==='pa')items.sort((a,b)=>(+a.p||0)-(+b.p||0));if(so==='pd')items.sort((a,b)=>(+b.p||0)-(+a.p||0));if(so==='n')items.sort((a,b)=>t(a.n).localeCompare(t(b.n)));
   cats.innerHTML=`<button class="chip" data-c="" aria-pressed="${!cat}">${LANG==='en'?'All':'Tout'}</button>`+cl.map(([k,l])=>`<button class="chip" data-c="${k}" aria-pressed="${cat===k}">${esc(l)}</button>`).join('');
   list.innerHTML=items.length?items.map(tab==='svc'?scard:pcard).join(''):`<p class="empty" style="grid-column:1/-1">${t(S.noRes)}</p>`;
   $$('[data-c]').forEach(c=>c.onclick=()=>{cat=c.dataset.c;draw()})};
  $$('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;cat='';$$('[data-tab]').forEach(x=>x.setAttribute('aria-selected',x===b));history.replaceState(null,'','?b='+tab);draw()});
  $('#fq').oninput=draw;$('#fsort').onchange=draw;setTimeout(draw,120)},
 reservation(){const f=$('#bookForm'),svc=$('#f-svc'),date=$('#f-date'),slots=$('#slots');let slot='';
  const drawSlots=()=>{const s=D.book.find(x=>x[0]===svc.value);const day=date.value?new Date(date.value+'T12:00').getDay():null;const mine=store.get('bj_bookings',[]).filter(b=>b.svc===s[0]&&b.date===date.value&&b.st!=='cancel').map(b=>b.slot);
   $('#ppl').innerHTML=s[4]?field('ppl',LANG==='en'?'Number of people':'Nombre de personnes','number',{value:'2',attrs:'min="1" max="12"'}):'';
   if(s[5]&&day!==null&&!s[5].includes(day)){slots.innerHTML=`<p style="color:var(--muted);margin:0">${LANG==='en'?'Saturdays only.':'Le samedi uniquement.'}</p>`;slot='';return}
   if(!date.value){slots.innerHTML=`<p style="color:var(--muted);margin:0">${LANG==='en'?'Choose a date first.':'Choisissez d’abord une date.'}</p>`;slot='';return}
   const today=new Date().toISOString().slice(0,10),now=new Date().toTimeString().slice(0,5);
   slots.innerHTML=s[3].map(h=>{const past=date.value===today&&h<=now,taken=mine.includes(h);return `<button type="button" class="chip" data-slot="${h}" aria-pressed="${slot===h}" ${past||taken?'disabled style="opacity:.4;cursor:not-allowed"':''}>${h}${taken?' ✓':''}</button>`}).join('');
   $$('[data-slot]',slots).forEach(b=>b.onclick=()=>{slot=b.dataset.slot;$$('[data-slot]',slots).forEach(x=>x.setAttribute('aria-pressed',x===b));$('#slot-e').textContent=''})};
  svc.onchange=()=>{slot='';drawSlots()};date.onchange=()=>{slot='';drawSlots()};drawSlots();
  f.onsubmit=e=>{e.preventDefault();let ok=validate(f);if(!slot){$('#slot-e').textContent=LANG==='en'?'Choose a time slot.':'Choisissez un créneau.';ok=false}if(!ok)return;
   const s=D.book.find(x=>x[0]===svc.value),d=Object.fromEntries(new FormData(f)),id=oid('R'),num=s[1]==='travel'?'FR':'CG';
   const o=store.get('bj_bookings',[]);o.unshift({id,svc:s[0],n:s[2],date:d.date,slot,ppl:d.ppl||'',st:'pending',num});store.set('bj_bookings',o);store.set('bj_profile',{...profile(),name:d.name,tel:d.tel});
   const msg=`${LANG==='en'?'Booking request':'Demande de réservation'} ${id}\n${t(s[2])}\n${LANG==='en'?'Date':'Date'} : ${d.date} — ${slot}${d.ppl?'\n'+(LANG==='en'?'People':'Personnes')+' : '+d.ppl:''}\n${LANG==='en'?'Name':'Nom'} : ${d.name}\nTél : ${d.tel}${d.note?'\n'+d.note:''}`;
   $('#bookDone').innerHTML=sendPanel((LANG==='en'?'Booking ':'Réservation ')+id,LANG==='en'?'Your request is saved with the status “pending”.':'Votre demande est enregistrée avec le statut « en attente ».',wa(num,msg));$('#bookDone').scrollIntoView({behavior:'smooth',block:'center'});slot='';drawSlots()}},
 panier(){renderCart();$('#cartWrap').addEventListener('click',e=>{const q=e.target.closest('[data-q]'),rm=e.target.closest('[data-rm]');if(!q&&!rm)return;let c=getCart();if(q){const l=c.find(x=>x.id===q.dataset.id);l.q+=+q.dataset.q;c=c.filter(x=>x.q>0)}if(rm)c=c.filter(x=>x.id!==rm.dataset.rm);setCart(c);renderCart()})},
 compte(){renderAcc('orders');$$('[data-acc]').forEach(b=>b.onclick=()=>renderAcc(b.dataset.acc))},
 delivery(){const f=$('#courseForm'),z=$('#f-zone'),est=$('#estimate'),b=br('delivery');const u=()=>est.textContent=(LANG==='en'?'Estimated delivery fee: ':'Frais de livraison estimés : ')+money(b.rows[+z.value][1])+(LANG==='en'?' (excluding purchases)':' (hors achats)');z.onchange=u;u();
  f.onsubmit=e=>{e.preventDefault();if(!validate(f))return;const d=Object.fromEntries(new FormData(f)),id=oid('L');const msg=`${LANG==='en'?'Delivery request':'Demande de livraison'} ${id}\nType : ${d.type}\n${LANG==='en'?'From':'Retrait'} : ${d.from}\n${LANG==='en'?'To':'Livraison'} : ${d.to}\nZone : ${t(b.rows[+d.zone][0])} — ${money(b.rows[+d.zone][1])}\n\n${d.what}\n\n${d.name} — ${d.tel}`;store.set('bj_profile',{...profile(),name:d.name,tel:d.tel,addr:d.to});$('#courseDone').innerHTML='<div style="margin-top:24px">'+sendPanel((LANG==='en'?'Request ':'Demande ')+id,LANG==='en'?'We reply with a quote before any purchase.':'Nous vous répondons avec un devis avant tout achat.',wa('CG',msg))+'</div>';$('#courseDone').scrollIntoView({behavior:'smooth',block:'center'})}},
};
after.secretary=after.travel=()=>{const f=$('#quoteForm');if(!f)return;f.onsubmit=e=>{e.preventDefault();if(!validate(f))return;const d=Object.fromEntries(new FormData(f)),b=br(f.dataset.b);store.set('bj_profile',{...profile(),name:d.name,tel:d.tel});window.open(wa(b.wa,`${LANG==='en'?'Hello':'Bonjour'} ${b.n}\n${d.dest?(LANG==='en'?'Destination':'Destination')+' : '+d.dest+(d.when?' ('+d.when+')':'')+'\n':''}${LANG==='en'?'Subject':'Objet'} : ${d.obj}\n\n${d.msg}\n\n${d.name} — ${d.tel}`),'_blank','noopener')}};

const TITLES={index:['Accueil','Home'],groupe:S.group,activites:S.acts,boutique:S.shop,reservation:S.book,panier:S.cart,compte:S.account,contact:S.contact,faq:S.faq,'mentions-legales':S.legalN,confidentialite:S.privacy,conditions:S.terms};
function render(){
 document.documentElement.lang=LANG;
 const key=page==='index'?'home':page;
 document.getElementById('hdr').innerHTML=header();
 document.getElementById('main').innerHTML=(R[key]||R.home)();
 document.getElementById('ftr').innerHTML=footer();
 const b=br(page);document.title=(b?b.n+' — '+t(b.tag):t(TITLES[page]||TITLES.index))+' | BAFOUANA EMPIRE · BJ MULTI SERVICES';
 bindCommon(); if(after[key])after[key]();
 if(location.hash){const el=document.getElementById(location.hash.slice(1));if(el)setTimeout(()=>el.scrollIntoView(),50)}
}
render();
})();
