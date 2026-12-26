// nom, dates, technos, contexte, travail, [chiffre, sens] côté construction, [chiffre, sens] côté sécurité
const M=[
["PRESCRI","2026","PHP 8, Symfony, framework interne Orange, Oracle PL/SQL","Tempête ou délestage électrique : les équipes d'astreinte ont besoin d'une seule vue, à jour.","5 flux temps réel branchés (Météo France, RTE, IMF2C, Océane, Canari) et traitements Oracle optimisés.",["-65 %","de temps sur les traitements de l'outil de gestion de crise"],null],
["DIANA","2025-2026","PHP 8, Symfony, framework interne Orange, tests automatisés","Suivre tout le réseau de transport télécom au même endroit.","Infocentre, exports de 100 000 lignes en moins de 30 s, tests passés d'environ 20 % à plus de 60 % de couverture.",["40 000+","équipements réseau suivis au même endroit"],null],
["SMARTCOM","2024-2025","PHP 8, Symfony, framework interne Orange, OpenLayers, Playwright","Surveiller les réseaux fixes et mobiles sans ressaisir l'information.","Fonctions de supervision, cartes, et plus de 10 API Orange intégrées.",["5 h","de saisie manuelle évitées par semaine, environ"],null],
["Click'n Run","2024","PHP 5.6, Zend, framework interne Orange, Checkmarx, SonarQube","Un outil de pilotage de projets en production, avec l'âge de son code.","Processus automatisés, failles et dette technique corrigées.",["-30 %","d'anomalies en attente, environ"],["40+","vulnérabilités et dettes techniques corrigées"]],
["API Mail Chiffré","2023","Java 21, Spring Boot, S/MIME, PKI","Des mails confidentiels, dont on peut prouver l'expéditeur.","Chiffrement et signature électronique des messages, analysés par Checkmarx et SonarQube.",["S/MIME","chiffrement et signature des mails, développés en Java"],["0","vulnérabilité critique ou bloquante à la livraison"]],
["API Vital","2023","Node.js, Express.js, API REST, Redis","Analyser les fichiers avec plusieurs antivirus, sans refaire dix fois le même travail.","Analyse en parallèle et cache sur l'empreinte des fichiers : environ 60 % d'appels évités.",["÷ 4","sur le temps de réponse"],["~60 %","d'analyses antivirus répétées évitées, sans perdre la détection multi-moteurs"]]];
const T={construit:["Mon impact, application par application","Touchez une ligne pour voir le besoin, mon travail et les technos.","Ingénieur depuis 2021. CGI, Sofrecom, Orange : j'y ai construit des outils que des équipes utilisent tous les jours."],
securise:["Trois missions sur six touchaient déjà à la sécurité","Les mêmes missions, relues avec cet œil.","Détecter, chiffrer, corriger : la sécurité a commencé dans mes missions, et se poursuit en Master 2 Cyber-Défense."]};
const $=i=>document.getElementById(i);
M.forEach(m=>{const d=document.createElement('details');d.className='m';d.innerHTML=`<summary><span class="n"></span><h3>${m[0]}</h3><span class="q"></span><span class="plus" aria-hidden="true">+</span></summary><div class="corps"><p><b>Le besoin</b>${m[3]}</p><p><b>Mon travail, ${m[1]}</b>${m[4]}</p><p><b>Technos</b>${m[2]}</p></div>`;$('liste').appendChild(d)});
function lire(v){document.documentElement.dataset.vue=v;document.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
[$('m-t').textContent,$('m-s').textContent,$('lecture').textContent]=T[v];
[...$('liste').children].forEach((d,i)=>{const r=v==='construit'?M[i][5]:M[i][6];d.classList.toggle('fin',!r);d.querySelector('.n').textContent=r?r[0]:'';d.querySelector('.q').textContent=r?r[1]:'Mission sans volet sécurité dédié'})}
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{lire(b.dataset.v);const q=b.getBoundingClientRect();regarder(q.left+q.width/2,q.top+q.height/2)});lire('construit');
// portrait vivant : 31 vues dessinées de la tête, et entre deux vues le mouvement est calculé à la cadence de l'écran
const moi=$('moi'),corps=$('corps'),photo=corps.querySelector('img'),toile=corps.querySelector('canvas'),ferme=moi.querySelector('.ferme'),calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const C=15,vise=[0,0],suit=[0,0],pos=[0,0],vit=[0,0],hasard=[0,0];let dernier=-1e9,avant=0,clin=2500,errer=2500,boucle=0,dessin=null;
function regarder(x,y){const q=moi.getBoundingClientRect(),d=Math.max(q.width*.6,innerWidth*.3);vise[0]=Math.tanh((x-q.left-q.width*.48)/d*1.35);vise[1]=Math.tanh((y-q.top-q.height*.4)/(d*.7));dernier=performance.now()}
addEventListener('pointermove',e=>regarder(e.clientX,e.clientY),{passive:true});addEventListener('pointerdown',e=>regarder(e.clientX,e.clientY),{passive:true});addEventListener('touchmove',e=>regarder(e.touches[0].clientX,e.touches[0].clientY),{passive:true});
// position de chaque vue sur le trajet de la tête, mesurée : la vitesse reste régulière
const ARC=[-1,-0.9696,-0.899,-0.8214,-0.769,-0.6926,-0.6278,-0.5556,-0.4675,-0.4032,-0.3232,-0.2572,-0.1866,-0.1101,-0.0517,0,0.0469,0.1111,0.196,0.2613,0.3299,0.4102,0.4693,0.5382,0.5761,0.6414,0.7438,0.8026,0.854,0.9303,1];function versVue(x){x=Math.max(-1,Math.min(1,x));let i=0;while(i<29&&ARC[i+1]<x)i++;return i+(x-ARC[i])/(ARC[i+1]-ARC[i])}
function pas(dt,b){for(let s=0;s<4;s++){const h=dt/4;for(const i of[0,1]){suit[i]+=(b[i]-suit[i])*(1-Math.exp(-h*18));vit[i]+=((suit[i]-pos[i])*150-vit[i]*24.5)*h;pos[i]+=vit[i]*h}}}
function anime(n){const dt=Math.min(.05,(n-avant)/1000||.016);avant=n;let b=vise;
if(n-dernier>6000){if(n>errer){errer=n+2200+Math.random()*3000;hasard[0]=Math.random()<.45?0:Math.random()*1.2-.6;hasard[1]=Math.random()*.6-.3}b=hasard}
pas(dt,b);const v=dessin(versVue(pos[0]*1.02));
corps.style.transform=`translate3d(${(pos[0]*.5).toFixed(3)}%,${(pos[1]*1.3).toFixed(3)}%,0) rotate(${(pos[0]*.7).toFixed(3)}deg)`;
if(n>clin+130)clin=n+2600+Math.random()*3400;ferme.style.opacity=n>clin&&Math.abs(v-C)<.12?1:0;
boucle=requestAnimationFrame(anime)}
(async()=>{if(calme)return;const g=toile.getContext('webgl',{antialias:false,preserveDrawingBuffer:false});if(!g)return;
const VS='attribute vec2 p;varying vec2 t;void main(){t=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 t;uniform sampler2D a,b,f,g;uniform float j,k,tour;
const vec2 T=vec2(823.,680.);vec2 F,G;
float lit(float q){float n=j*4.+q,c=mod(n,12.),l=floor(n/12.);vec2 u=clamp(t,vec2(.5/138.,.5/114.),vec2(137.5/138.,113.5/114.));return(texture2D(f,(vec2(c,l)+u)/vec2(12.,10.)).r*255.-128.)/127.*40.;}
vec3 tuile(float n,float o,vec2 p){vec2 u=clamp(p,vec2(.6/138.,.6/114.),vec2(137.4/138.,113.4/114.));return texture2D(g,(vec2(mod(n,6.),floor(n/6.)+o)+u)/vec2(6.,12.)).rgb;}
vec3 geo(vec2 p,float o){return mix(tuile(j,o,p-k*F),tuile(min(j+1.,30.),o,p-(1.-k)*G),k);}
void main(){F=vec2(lit(0.),lit(1.))/T;G=vec2(lit(2.),lit(3.))/T;
vec4 c=mix(texture2D(a,t-k*F),texture2D(b,t-(1.-k)*G),smoothstep(0.,1.,k));
// petites ombres : sur la peau seulement, et seulement quand la tête tourne
float n=min(1.,abs(tour)*1.25);if(c.a>.5&&n>.01){vec3 o=c.rgb/c.a;float peau=smoothstep(.30,.52,o.r)*smoothstep(.07,.17,o.r-o.b);
if(peau>.01){vec3 q=geo(t,0.);float h=q.b*255.;vec3 N;N.xy=(q.rg*255.-128.)/127.;N.z=sqrt(max(.04,1.-dot(N.xy,N.xy)));
vec3 L=normalize(vec3(sign(tour)*.80,-.38,.75));vec2 dir=normalize(L.xy);float pente=L.z/length(L.xy),occ=0.;
for(int i=1;i<=9;i++){float s=float(i)*6.;occ=max(occ,smoothstep(2.,14.,geo(t+dir*s/T,0.).b*255.-h-s*pente*.75)*(1.-float(i)/11.));}
float x=dot(N,L)-.35*occ,s1=1.-smoothstep(.40,.62,x),s2=1.-smoothstep(.12,.34,x);
c.rgb*=mix(vec3(1.),vec3(.90,.845,.83),s1*n*peau)*mix(vec3(1.),vec3(.90,.85,.84),s2*n*peau);}}
gl_FragColor=c;}`;
const P=g.createProgram();for(const[k,s]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]]){const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);g.attachShader(P,o)}g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return;g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);const l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
const U=n=>g.getUniformLocation(P,n),uj=U('j'),uk=U('k');['a','b','f'].forEach((n,i)=>g.uniform1i(U(n),i));g.uniform1i(U('g'),4);const ut=U('tour');
const lire1=async(src,pre)=>{const m=new Image();m.src=src;await m.decode();const x=g.createTexture();g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,x);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pre);g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,m);for(const[a,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,v);return x};
const vues=[];let bas=C,haut=C;
try{const[fl,c,re]=await Promise.all([lire1('img/flux.png',false),lire1('img/vue-15.webp',true),lire1('img/relief.webp',false)]);vues[C]=c;g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,fl);g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,re)}catch(e){return}
dessin=v=>{v=Math.max(bas,Math.min(haut,v));const i=Math.max(bas,Math.min(Math.floor(v),haut-1,29)),d=Math.min(haut,i+1);
const taille=Math.min(devicePixelRatio||1,2),w=Math.round(corps.clientWidth*taille),h=Math.round(corps.clientHeight*taille);if(toile.width!==w||toile.height!==h){toile.width=w;toile.height=h;g.viewport(0,0,w,h)}
g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,vues[i]);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,vues[d]);g.uniform1f(uj,i);g.uniform1f(ut,ARC[i]+(ARC[d]-ARC[i])*(v-i));g.uniform1f(uk,d===i?0:v-i);g.drawArrays(g.TRIANGLE_STRIP,0,4);if(photo.style.visibility!=='hidden')photo.style.visibility='hidden';return v};
toile.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(boucle);dessin=null;toile.style.display='none';photo.style.visibility=''});
new IntersectionObserver(o=>{const v=o[o.length-1].isIntersecting;if(v&&!boucle&&dessin)boucle=requestAnimationFrame(anime);if(!v){cancelAnimationFrame(boucle);boucle=0}}).observe(moi);
// les vues s'ajoutent en s'éloignant du centre ; la tête ne va que jusqu'où elles sont chargées
const cote=async s=>{for(let k=1;k<=C;k++){const i=C+s*k;try{vues[i]=await lire1(`img/vue-${String(i).padStart(2,'0')}.webp`,true)}catch(e){return}s<0?bas=i:haut=i}};
await Promise.all([cote(-1),cote(1)]);moi.dataset.pret=1})();
// carte Lab17 : un petit personnage porte le sujet de case en case
(()=>{const carte=$('carte'),perso=$('perso'),S=[...carte.querySelectorAll('[data-s]')].sort((a,b)=>(a.closest('.re')?1:0)-(b.closest('.re')?1:0));let ici=-1,t=0,p=[0,0];
const but=e=>{const c=carte.getBoundingClientRect(),q=e.getBoundingClientRect(),r=q.right-c.left-54;return[Math.max(0,Math.min(r,carte.clientWidth-66)),q.top-c.top-34]};
const depart=()=>{const e=carte.querySelector('.so');const[x,y]=but(e);return[x-10,y]};
function pose(q,saut){const a=p;p=q;perso.style.transform=`translate(${q[0]}px,${q[1]}px)`;if(!saut||calme||!perso.animate)return;const d=Math.hypot(q[0]-a[0],q[1]-a[1]),h=Math.min(130,46+d*.22),k=[];for(let i=0;i<=12;i++){const u=i/12;k.push({transform:`translate(${a[0]+(q[0]-a[0])*u}px,${a[1]+(q[1]-a[1])*u-h*4*u*(1-u)}px) rotate(${Math.sin(u*Math.PI)*(q[0]>=a[0]?14:-14)}deg)`})}perso.animate(k,{duration:Math.min(720,380+d*.5),easing:'cubic-bezier(.35,.1,.4,1)'})}
function aller(i,suit){S.forEach((e,k)=>e.classList.toggle('ici',k===i));ici=i;const e=S[i],b=e.closest('.bo');$('tag').textContent=b.dataset.tag;perso.querySelector('.co1').style.fill=getComputedStyle(b).backgroundColor;pose(but(e),true);$('ou').textContent=`${i+1} sur ${S.length}, ${b.querySelector('h3').textContent}`;
if(suit){const q=e.getBoundingClientRect();if(q.top<130||q.bottom>innerHeight-150)scrollTo({top:scrollY+q.top-innerHeight*.38,behavior:calme?'auto':'smooth'})}}
function stop(){clearInterval(t);t=0;$('joue').textContent=ici===S.length-1?'Un autre sujet':'Continuer'}
$('joue').onclick=()=>{if(t)return stop();if(ici>=S.length-1)ici=-1;$('joue').textContent='Pause';aller(ici+1,true);t=setInterval(()=>{aller(ici+1,true);if(ici===S.length-1)stop()},1250)};
addEventListener('wheel',()=>t&&stop(),{passive:true});addEventListener('touchmove',()=>t&&stop(),{passive:true});
S.forEach((e,i)=>{if(e.tagName==='BUTTON')e.onclick=()=>{if(t)stop();aller(i);$('joue').textContent='Continuer'}});
function cale(){const c=carte.getBoundingClientRect(),a=$('z0').getBoundingClientRect(),b=$('z9').getBoundingClientRect(),f=$('fil');f.style.top=a.top-c.top+a.height*.35+'px';f.style.height=b.top+b.height/2-a.top-a.height*.35+'px';pose(ici<0?depart():but(S[ici]))}
new ResizeObserver(cale).observe(carte);document.fonts&&document.fonts.ready.then(cale);$('ou').textContent=S.length+' étapes';
// vote en glissant les cartes, comme dans l'appli (sujets d'exemple)
const Q=["Et si on arrêtait de dormir ?","Et si la Lune disparaissait ?","Et si on vivait sous l'eau ?"];let r=[],oui=0;const pile=$('pile');
function pilee(){pile.innerHTML='';r=Q.slice();oui=0;r.slice().reverse().forEach((q,i)=>{const d=document.createElement('div');d.textContent=q;d.style.transform=`rotate(${[5,-3,0][i]}deg)`;pile.appendChild(d);glisse(d)});$('oui').textContent='Oui';$('non').hidden=false}
function vote(v){const d=pile.lastElementChild;if(!r.length)return pilee();r.shift();oui+=v;d.style.transform=`translateX(${v?130:-130}%) rotate(${v?24:-24}deg)`;d.style.opacity=0;setTimeout(()=>d.remove(),calme?0:260);
if(!r.length){const f=document.createElement('div');f.className='fin';f.textContent=oui?`${oui} oui sur 3. ${oui>1?'Les sujets partent':'Le sujet part'} au Studio !`:'Aucun oui. Le moteur en cherchera d\'autres cette nuit.';pile.prepend(f);$('non').hidden=true;$('oui').textContent='Revoter'}}
function glisse(d){let x0=null,dx=0;d.onpointerdown=e=>{if(d!==pile.lastElementChild)return;x0=e.clientX;dx=0;d.setPointerCapture(e.pointerId);d.classList.add('tire')};d.onpointermove=e=>{if(x0===null)return;dx=e.clientX-x0;d.style.transform=`translateX(${dx}px) rotate(${dx*.07}deg)`};d.onpointerup=d.onpointercancel=e=>{if(x0===null)return;x0=null;d.classList.remove('tire');Math.abs(dx)>70&&e.type==='pointerup'?vote(dx>0?1:0):d.style.transform=''}}
$('oui').onclick=()=>vote(1);$('non').onclick=()=>vote(0);pilee();
// chaînes de livraison : une erreur arrête tout avant la mise en ligne
const CH=[...document.querySelectorAll('.ch')],KO=[1,0,1,null],FIN=['Le site et ses règles sont en ligne.','La nouvelle version est proposée aux téléphones.','La mise à jour est prête.','Le classement du jour est publié.'],dort=n=>new Promise(o=>setTimeout(o,n)),tour=[0,0,0,0];
async function lance(i){const n=++tour[i],c=CH[i],L=[...c.querySelectorAll('li')],m=c.querySelector('.res'),ko=$('bug').getAttribute('aria-pressed')==='true'?KO[i]:null;L.forEach(l=>l.className='');m.textContent='';for(let k=0;k<L.length;k++){L[k].className='enc';await dort(calme?60:480+Math.random()*260);if(n!==tour[i])return;if(k===ko){L[k].className='ko';m.textContent='Arrêté ici. Rien ne part en ligne.';return}L[k].className='ok'}m.textContent=FIN[i]}
CH.forEach((c,i)=>c.querySelector('.go').onclick=()=>lance(i));$('livre').onclick=()=>CH.forEach((c,i)=>lance(i));$('bug').onclick=e=>{const b=e.currentTarget,v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);b.textContent=v?'Erreur glissée':'Glisser une erreur';CH.forEach((c,i)=>lance(i))}})();
// vitrine : à la main ou avec le Studio, et les écrans du Hub
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{const v=b.dataset.mode==='1';document.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('tach').classList.toggle('auto',v);const n=[...$('tach').children];n.forEach((d,i)=>{const q=d.querySelector('dd');q.textContent=v?q.dataset.b:q.dataset.a;d.style.transitionDelay=v?i*70+'ms':'0ms'})});
$('ecrans').querySelectorAll('button').forEach(b=>b.onclick=()=>{$('ecrans').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('hub1').src=$('hub1').src.replace(/hub-\w+/,'hub-'+b.dataset.e);$('hub2').src=$('hub2').src.replace(/tel-\w+/,'tel-'+b.dataset.t)});
// Hub et Studio : une action d'un côté, l'effet de l'autre, même après une coupure
(()=>{const duo=$('duo'),[H,,S]=duo.children,pt=duo.querySelector('.pt'),ST=['À faire','En cours','Prêt','Publié'],CL=['','en','pr','pb'],T=['Et si la Lune disparaissait ?','Et si la Lune se rapprochait ?'],NOM=['Sujet','Script','Images','Clips','Montage','Kit'],att=n=>new Promise(o=>setTimeout(o,n));
let h,s,net,file,rate,envoi,gen=0,pousse=false;
const dit=t=>$('jo').textContent=t;
function neuf(){gen++;h={t:0,u:0,s:0,e:0,k:0};s={t:0,u:0,s:0,e:0,k:0};net=true;file=[];rate=false;envoi=-1;pousse=false;peint()}
function peint(){[[H,h],[S,s]].forEach(([c,d])=>{c.querySelector('.ti').textContent=T[d.t];c.querySelector('.pu').innerHTML=`<span class="${CL[d.s]}">${ST[d.s]}</span>`+(d.u?'<span class="ur">Urgent</span>':'')+(c===H&&d.s===1?`<span>${NOM[d.e-1]} ${d.e}/6</span>`:'')});
[...S.querySelectorAll('.et6 li')].forEach((l,i)=>l.classList.toggle('ok',i<s.e));[...H.querySelectorAll('.et6 li')].forEach(l=>l.classList.toggle('ok',!!h.k));
duo.classList.toggle('coupe',!net);$('net').textContent=net?'Couper Internet':'Rétablir';$('net').setAttribute('aria-pressed',!net);$('att').textContent=file.length?file.length+' en attente':net?'':'hors ligne';
$('urg').textContent=h.u?"Retirer l'urgence":'Marquer urgent';$('ren').textContent=h.k&&h.s<3?'Marquer publié':'Changer le titre';$('ren').disabled=h.s===3;$('etape').textContent=s.s===3?'Recommencer':'Finir une étape';$('etape').disabled=s.e>5&&s.s!==3;$('liv').disabled=s.e<6||s.k||envoi>=0;$('liv').textContent=envoi>=0?`Envoi ${envoi} %`:s.k?'Livré':"Livrer à l'équipe"}
function point(versHub){const m=matchMedia('(min-width:760px)').matches,z=pt.parentNode,L=m?z.clientWidth:z.clientHeight,k=[0,L].map(v=>({transform:m?`translateX(${v}px)`:`translateY(${v}px)`,opacity:1}));if(versHub)k.reverse();if(!calme)pt.animate(k,{duration:480,easing:'ease-in-out'});return att(calme?60:480)}
const flash=c=>{c.classList.add('recu');setTimeout(()=>c.classList.remove('recu'),420)};
// Hub vers Studio : écoute en direct, relecture complète au retour du réseau
async function duHub(m){peint();if(!net){rate=true;return dit('Le Hub a changé, mais ce PC est hors ligne. Le Studio relira tout au retour.')}const g=gen;await point(false);if(g!==gen)return;if(!net){rate=true;return}s.t=h.t;s.u=h.u;if(h.s===3)s.s=3;peint();flash(S);dit(m)}
// Studio vers Hub : tout passe par une file gardée sur le PC
function duStudio(maj,m){file.push([maj,m]);peint();if(net)pomper();else dit("Hors ligne, et alors ? Le travail continue. L'action attend sur le PC.")}
async function pomper(){if(pousse)return;pousse=true;const g=gen;while(net&&file.length){const[maj,m]=file[0];await point(true);if(g!==gen)return;if(!net)break;file.shift();Object.assign(h,maj);peint();flash(H);dit(m)}pousse=false}
$('urg').onclick=()=>{h.u=h.u?0:1;duHub(h.u?'Urgent dans le Hub, urgent dans le Studio.':'Le badge est retiré des deux côtés.')};
$('ren').onclick=()=>{if(h.k){h.s=3;return duHub("Publié. Le créateur le voit dans son Studio, sans qu'on le prévienne.")}h.t=1-h.t;duHub('Nouveau titre dans le Hub, nouveau titre dans le Studio.')};
$('etape').onclick=()=>{if(s.s===3){neuf();return dit('Nouvel épisode.')}s.e++;s.s=Math.max(1,s.s);duStudio({e:s.e,s:1},`${NOM[s.e-1]} : fini. L'équipe le voit dans le Hub.`)};
$('net').onclick=async()=>{net=!net;peint();if(!net)return dit(envoi>=0?`Internet est coupé. L'envoi attend à ${envoi} %.`:'Internet est coupé sur ce PC. Continuez à travailler dans le Studio.');dit(file.length?'Internet est revenu. Tout part dans l\'ordre.':'Internet est revenu.');if(rate){rate=false;await duHub('Internet est revenu. Le Studio a relu le Hub, il est à jour.')}pomper()};
$('liv').onclick=async()=>{if(!net)return dit("Hors ligne : la vidéo ne peut pas partir. Elle est prête, il suffira de cliquer au retour.");const g=gen;envoi=0;dit('Un seul clic. La vidéo part sur le Drive…');while(envoi<100){peint();await att(calme?20:90);if(g!==gen)return;if(net)envoi+=4}envoi=-1;s.k=1;s.s=2;duStudio({k:1,s:2,e:6},'Vidéo, titres, descriptions, hashtags : tout est regroupé dans le Hub, prêt à publier.')};
let joue=false;$('demo').onclick=async()=>{if(joue)return;joue=true;$('demo').disabled=true;neuf();const g=gen,q=duo.getBoundingClientRect();if(q.bottom>innerHeight||q.top<0)scrollTo({top:scrollY+q.top-Math.max(12,(innerHeight-q.height)/2),behavior:calme?'auto':'smooth'});
for(const[b,n]of[['etape',1900],['urg',2100],['etape',1500],['net',1900],['etape',1000],['etape',1000],['etape',1700],['net',3400],['etape',1700],['liv',1200],['net',1900],['net',3600],['ren',800]]){if(g!==gen)break;await att(b==='etape'&&n<1100?500:900);$(b).click();await att(n)}joue=false;$('demo').disabled=false;$('demo').textContent='Revoir la démo'};
neuf()})();
// le mur derrière moi : un clavier abstrait qui joue en silence la Gnossienne n° 1 de Satie (1890).
// notes relevées sur l'édition Mutopia de Knute Snortum
(()=>{let ac=null,sortie=null;const tampons={};
function audio(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const c=ac.createDynamicsCompressor(),g=ac.createGain(),w=ac.createGain(),r=ac.createConvolver(),n=ac.sampleRate*1.8|0,b=ac.createBuffer(2,n,ac.sampleRate);for(const k of[0,1]){const d=b.getChannelData(k);let y=0;for(let i=0;i<n;i++){y+=(Math.random()*2-1-y)*.35;d[i]=y*Math.pow(1-i/n,3.2)}}r.buffer=b;g.gain.value=.55;w.gain.value=.22;g.connect(c);g.connect(r);r.connect(w);w.connect(c);c.connect(ac.destination);sortie=g}if(ac.state==='suspended')ac.resume();return ac}
function tampon(m){if(tampons[m])return tampons[m];const sr=ac.sampleRate,f=440*2**((m-69)/12),dur=Math.min(4,2.2+(76-m)*.05),n=sr*dur|0,b=ac.createBuffer(1,n,sr),d=b.getChannelData(0),B=.00035;
for(let h=1;h<=11;h++){const fh=f*h*Math.sqrt(1+B*h*h);if(fh>sr*.42)break;const am=Math.pow(h,-1.25)*(h===7?.35:1)*Math.exp(-h*(m-48)*.006),dec=(1.15+.62*h)*(f/330)**.35;const ec=Math.min(1,f/520)*.36;for(const de of[-ec,ec]){const c=2*Math.cos(2*Math.PI*(fh+de*h**.5)/sr);let y1=0,y2=-Math.sin(2*Math.PI*(fh+de*h**.5)/sr);for(let i=0;i<n;i++){const y=c*y1-y2;y2=y1;y1=y;const t=i/sr;d[i]+=y*am*.5*(.7*Math.exp(-dec*2.1*t)+.3*Math.exp(-dec*.55*t))}}}
let p=0,z=0;for(let i=0;i<sr*.03;i++){z+=(Math.random()*2-1-z)*.25;d[i]+=z*.35*Math.exp(-i/sr*170)}const at=sr*.0025;for(let i=0;i<at;i++)d[i]*=i/at;const fin=sr*.12;for(let i=0;i<fin;i++)d[n-1-i]*=i/fin;for(let i=0;i<n;i++)p=Math.max(p,Math.abs(d[i]));for(let i=0;i<n;i++)d[i]*=.8/p;return tampons[m]=b}
function son(m,force,quand,tenue){const s=ac.createBufferSource(),g=ac.createGain(),l=ac.createBiquadFilter(),pan=ac.createStereoPanner?ac.createStereoPanner():null;s.buffer=tampon(m);l.type='lowpass';l.frequency.value=900+force*6500;g.gain.setValueAtTime(force,quand);s.connect(l);l.connect(g);if(pan){pan.pan.value=Math.max(-.6,Math.min(.6,(m-70)/28));g.connect(pan);pan.connect(sortie)}else g.connect(sortie);s.start(quand);if(tenue)relache({g},quand+tenue);return{g}}
function relache(v,q){v.g.gain.cancelScheduledValues(q);v.g.gain.setTargetAtTime(0,q,.13)}

const H=n=>({c:0,d:2,e:4,f:5,g:7,a:9,b:11}[n[0]]+(n[1]==='b'&&n.length>2?-1:0)+12*(+n[n.length-1]+1));
// une mesure : [temps, durée, note, petite note éventuelle]
const A=[[1,.5,'c5'],[1.5,.5,'eb5'],[2,1,'d5'],[3,1,'c5']],F4=[[0,4,'f4',null,1]],S=[[0,1,'g4','ab4'],[1,3,'f4','g4']],T1=[A,[[0,2,'b4','c5'],[2,2,'b4','c5']],A,[[0,2,'f5','e5'],[2,2,'f5','e5']],A,[[0,2,'b4','c5'],[2,2,'g4','ab4']],[[0,1,'g4','f4'],[1,2.5,'g4','f4']],S,F4],
L2=[[0,2,'bb4','ab4'],[2,2,'g4','ab4']],T2=[L2,L2,S,F4],T3=[[[.5,.5,'c5'],[1,.5,'d5'],[1.5,.5,'e5'],[2,.5,'f5'],[2.5,.5,'g5'],[3,.5,'b5'],[3.5,.5,'g5']],[[0,1,'f5'],[1,3,'f5','g5']],[[0,2,'f5','g5'],[2,2,'e5','f5']],[[0,2,'c5','db5'],[2,2,'b4','c5']],S,F4],T4=[A,[[0,4,'b4','c5']],A,[[0,4,'f5','e5']]];
const fm=['f2','ab3','c4','f4'],cm=['c3','eb3','g3','c4'],bm=['bb1','f3','bb3','db4'],h1=[fm,fm,fm,fm,fm,fm,cm,fm,fm],h2=[bm,bm,fm,fm],h3=Array(6).fill(fm),h4=Array(4).fill(fm);
const FORME=[[T1,h1,''],[T2,h2,'Très luisant'],[T3,h3,'Questionnez'],[T2,h2,''],[T4,h4,'Du bout de la pensée'],[T2,h2,''],[T3,h3,'Postulez en vous-même'],[T2,h2,'Sur la langue']];
const EV=[],MOTS=[];let tt=0;for(const[t,h,mot]of FORME){if(mot)MOTS.push([tt,mot]);t.forEach((m,i)=>{for(const[q,d,n,p,muet]of m){if(muet)continue;if(p)EV.push([tt+q-.13,.22,H(p),.34,1]);const der=q+d>=4&&t[i+1]===F4;EV.push([tt+q,der?d+4:d,H(n),.62+(H(n)-65)*.008,1])}const c=h[i];EV.push([tt,3.9,H(c[0]),.42,0]);for(const n of c.slice(1)){EV.push([tt+1,1.9,H(n),.24,0]);EV.push([tt+3,.95,H(n),.2,0])}tt+=4})}EV.sort((a,b)=>a[0]-b[0]);const FIN=tt+2;
// dessin : touches monumentales, ton sur ton, légèrement inclinées
const BL=[0,2,4,5,7,9,11],estN=m=>!BL.includes(m%12),ANG=-.105;
function mur(id,etendue){const c=$(id),g=c.getContext('2d'),o={c,m:{},r:0,vu:false};let W=0,Hh=0,r=1,w=0,x0=0,K=[];
const place=()=>{const q=c.getBoundingClientRect();r=Math.min(devicePixelRatio||1,2);W=Math.round(q.width*r);Hh=Math.round(q.height*r);if(c.width!==W||c.height!==Hh){c.width=W;c.height=Hh}const[a,b,mini]=etendue(q.width),bl=[];for(let m=a;m<=b;m++)if(!estN(m))bl.push(m);w=Math.max(W*1.06/bl.length,mini*r);x0=W/2-bl.length*w/2;K=[];
// quelques touches de plus de chaque côté, pour que le mur continue hors du cadre
let i=0;for(let m=a;m<=b;m++){if(!estN(m))K.push({m,x:x0+(i++)*w,n:0});else K.push({m,x:x0+i*w,n:1})}for(let m=a-1,j=-1;j>=-3;m--)if(!estN(m))K.unshift({m,x:x0+(j--)*w,n:0});else K.push({m,x:x0+(j+1)*w,n:1});for(let m=b+1,j=i;j<i+3;m++)if(!estN(m))K.push({m,x:x0+(j++)*w,n:0});else K.push({m,x:x0+j*w,n:1})};
const haut=()=>Hh*.60,trouve=(x,y)=>{const q=c.getBoundingClientRect();let X=(x-q.left)*r-W/2,Y=(y-q.top)*r;const X2=X*Math.cos(-ANG)-Y*Math.sin(-ANG)+W/2,Y2=X*Math.sin(-ANG)+Y*Math.cos(-ANG);if(Y<0||Y>Hh)return 0;if(Y2<haut())for(const k of K)if(k.n&&Math.abs(X2-k.x)<w*.31)return k.m;for(const k of K)if(!k.n&&X2>=k.x&&X2<k.x+w)return k.m;return 0};
function dessine(n){const sec=document.documentElement.dataset.vue==='securise',T=sec?{f:'#0a4a38',tr:'rgba(0,20,14,.42)',om:'rgba(0,18,12,.26)',no:'#073a2c',fl:'#052c21',ar:'#11614a',lu:[96,214,168],ln:[70,176,136],gl:.62,gn:.75}:{f:'#ff5b2e',tr:'rgba(110,18,0,.42)',om:'rgba(120,20,0,.24)',no:'#e0461a',fl:'#ab2c0a',ar:'#ff8a60',lu:[255,226,150],ln:[255,214,130],gl:.95,gn:1};
g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,Hh);g.translate(W/2,0);g.rotate(ANG);g.translate(-W/2,0);const y0=-W*.09,y1=Hh+W*.09,h=haut();let vie=false;const e=k=>{const s=o.m[k.m];if(!s)return 0;const t=(n-s.t)/1000,v=s.fin?Math.max(0,1-(n-s.fin)/900):1,a=Math.min(1,t/.09)*(.55+.45*Math.exp(-t*.7))*s.f*v*v;if(v<=0)delete o.m[k.m];else vie=true;return a};
for(const k of K)if(!k.n){const a=e(k);if(a>.004){const[p,q,s]=T.lu,G=g.createLinearGradient(0,h*.45,0,y1);G.addColorStop(0,`rgba(${p},${q},${s},${T.gl*.16*a})`);G.addColorStop(1,`rgba(${p},${q},${s},${Math.min(1,T.gl*a)})`);g.fillStyle=G;g.fillRect(k.x,y0,w,y1-y0);g.fillStyle=T.om;g.globalAlpha=a;g.fillRect(k.x,y0,w*.07,y1-y0);g.globalAlpha=1}g.fillStyle=T.tr;g.fillRect(k.x-1.200*r,y0,2.400*r,y1-y0)}
const R=w*.075,barre=(x,b,l,f)=>{g.beginPath();g.moveTo(x,y0);g.lineTo(x+l,y0);g.lineTo(x+l,b-R);g.quadraticCurveTo(x+l,b,x+l-R,b);g.lineTo(x+R,b);g.quadraticCurveTo(x,b,x,b-R);g.closePath();g.fillStyle=f;g.fill()};
for(const k of K)if(k.n){const a=e(k),l=w*.58,x=k.x-l/2,s=1-a*.75;
// longue ombre en biais, flanc, dessus, arête éclairée
g.beginPath();g.moveTo(x+l,y0);g.lineTo(x+l+w*.30*s,y0);g.lineTo(x+l+w*.30*s,h+w*.20*s);g.lineTo(x+w*.24*s,h+w*.20*s);g.lineTo(x,h);g.lineTo(x+l,h);g.closePath();g.fillStyle=T.om;g.fill();
barre(x,h,l,T.fl);barre(x+l*.09,h-w*(.17-.09*a),l*.82,T.no);if(a>.004){const[p,q,u]=T.ln;barre(x+l*.09,h-w*(.17-.09*a),l*.82,`rgba(${p},${q},${u},${Math.min(1,T.gn*a)})`)}g.fillStyle=T.ar;g.globalAlpha=.55;g.fillRect(x+l*.09,y0,r*2.200,h-w*.17-R-y0);g.globalAlpha=1}
o.r=vie&&o.vu?requestAnimationFrame(dessine):0}
o.maj=()=>{if(!o.r&&o.vu)o.r=requestAnimationFrame(dessine)};o.on=(m,f=1)=>{o.m[m]={t:performance.now(),f,fin:0};o.maj()};o.off=m=>{const s=o.m[m];if(s&&!s.fin){s.fin=performance.now();o.maj()}};o.trouve=trouve;o.x=m=>{const k=K.find(k=>k.m===m);return k?(k.x+(k.n?0:w/2))/W:.5};
new ResizeObserver(()=>{place();o.r=0;o.maj()}).observe(c);new IntersectionObserver(l=>{o.vu=l[l.length-1].isIntersecting;if(o.vu){o.r=0;o.maj()}}).observe(c);new MutationObserver(()=>o.maj()).observe(document.documentElement,{attributes:true,attributeFilter:['data-vue']});place();return o}
const fond=mur('mur1',l=>[65,83,l<700?58:0]),grand=mur('mur2',l=>l<700?[65,83,0]:[53,83,0]);
// en haut : la mélodie, en silence, tant que la page est visible
let pas0=0,i0=0,arr=[];const LENT=.92;function muet(n){if(fond.vu&&!joue&&!document.hidden){const dt=Math.min(.1,(n-(muet.p||n))/1000);pas0+=dt/LENT;while(i0<EV.length&&EV[i0][0]<=pas0){const[t,d,m,f,mel]=EV[i0++];if(!mel)continue;fond.on(m,.35+f*.75);arr.push([t+d*.96,m]);if(performance.now()-dernier>6000){hasard[0]=Math.max(-.7,Math.min(.7,(fond.x(m)-.62)*1.5));hasard[1]=-.18;errer=performance.now()+2600}}arr=arr.filter(([t,m])=>t>pas0||(fond.off(m),false));if(pas0>FIN){pas0=0;i0=0}}muet.p=n;requestAnimationFrame(muet)}
if(!calme)setTimeout(()=>requestAnimationFrame(muet),1600);
let sous=0;document.querySelector('.piece').addEventListener('pointermove',e=>{const m=e.pointerType==='touch'?0:fond.trouve(e.clientX,e.clientY);if(m!==sous){if(sous)fond.off(sous);if(m)fond.on(m,.6);sous=m}});document.querySelector('.piece').addEventListener('pointerleave',()=>{if(sous)fond.off(sous);sous=0});
// en bas : on l'entend, et on peut jouer
let joue=false,voix=[],minut=0,t0=0,i1=0,i2=0,off=[];const TEMPO=.86,bout=$('ecoute'),ind=$('indic');
function arrete(){if(!joue)return;joue=false;clearInterval(minut);voix.forEach(v=>relache(v,ac.currentTime));voix=[];off.forEach(([,m])=>grand.off(m));off=[];vus.forEach(clearTimeout);vus=[];ind.classList.remove('la');bout.setAttribute('aria-pressed',false);bout.textContent='Écouter'}
let vus=[];function avance(){const now=ac.currentTime,b=(now-t0)/TEMPO;while(i1<EV.length&&EV[i1][0]<b+1.2){const[t,d,m,f]=EV[i1++],q=Math.max(now,t0+t*TEMPO+(Math.random()-.5)*.012);voix.push(son(m,f*(.94+Math.random()*.12),q,d*TEMPO*1.04));vus.push(setTimeout(()=>{grand.on(m,.4+f*.7);off.push([t+d,m])},(q-now)*1000))}if(voix.length>60)voix=voix.slice(-40);off=off.filter(([t,m])=>t>b||(grand.off(m),false));
while(i2<MOTS.length&&MOTS[i2][0]<=b){const w=MOTS[i2++][1];ind.textContent=w;ind.classList.add('la');vus.push(setTimeout(()=>ind.classList.remove('la'),9000))}if(b>FIN)arrete()}
bout.onclick=()=>{if(joue)return arrete();audio();joue=true;bout.textContent='Arrêter';bout.setAttribute('aria-pressed',true);[...new Set(EV.map(e=>e[2]))].forEach(tampon);t0=ac.currentTime+.35;i1=i2=0;avance();minut=setInterval(avance,60)};
const D={},cv=grand.c;function touche(e){const m=grand.trouve(e.clientX,e.clientY),d=D[e.pointerId];if(d&&d.m===m)return;lache(e);if(!m){D[e.pointerId]={m:0};return}audio();D[e.pointerId]={m,v:son(m,.62,ac.currentTime,0)};grand.on(m,1)}function lache(e){const d=D[e.pointerId];if(d&&d.m){relache(d.v,ac.currentTime+.35);grand.off(d.m)}delete D[e.pointerId]}
cv.addEventListener('pointerdown',e=>{if(e.button)return;arrete();touche(e)});addEventListener('pointermove',e=>{if(D[e.pointerId])touche(e)});for(const n of['pointerup','pointercancel'])addEventListener(n,lache);
window.__mur={EV,MOTS,FIN,fond,grand,pos:()=>pas0,aller:b=>{t0=ac.currentTime-b*TEMPO;i1=EV.findIndex(e=>e[0]>=b);i2=MOTS.findIndex(e=>e[0]>=b);if(i2<0)i2=MOTS.length}}})();
$('mail').onclick=async()=>{try{await navigator.clipboard.writeText('nouamanelachhab@gmail.com');$('copie').textContent='Adresse copiée.'}catch(e){$('copie').textContent="Copie impossible ici : sélectionnez l'adresse."}};
