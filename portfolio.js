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
// piano : 15 touches blanches pour les 15 lettres de mon nom
(()=>{const clav=$('clav'),lt=[...document.querySelectorAll('.lt')],K={},DEG=[0,2,4,5,7,9,11],NOMS={0:'do',1:'do dièse',2:'ré',3:'ré dièse',4:'mi',5:'fa',6:'fa dièse',7:'sol',8:'sol dièse',9:'la',10:'la dièse',11:'si'};
for(let i=0;i<15;i++){const m=60+12*(i/7|0)+DEG[i%7],b=document.createElement('div');b.className='bl';b.dataset.m=m;b.textContent='NOUAMANELACHHAB'[i];b.setAttribute('aria-label',NOMS[m%12]);clav.appendChild(b);K[m]=b;b.i=i}
for(let i=0;i<14;i++)if(![2,6].includes(i%7)){const m=61+12*(i/7|0)+DEG[i%7],b=document.createElement('div');b.className='no';b.dataset.m=m;b.style.left=(i+1)/15*100+'%';b.setAttribute('aria-label',NOMS[m%12]);clav.appendChild(b);K[m]=b}
// le son est calculé, sans aucun fichier : cordes doubles, harmoniques un peu faux comme sur un vrai piano, choc du marteau
let ac=null,sortie=null;const tampons={};
function audio(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const c=ac.createDynamicsCompressor(),g=ac.createGain(),w=ac.createGain(),r=ac.createConvolver(),n=ac.sampleRate*1.8|0,b=ac.createBuffer(2,n,ac.sampleRate);for(const k of[0,1]){const d=b.getChannelData(k);let y=0;for(let i=0;i<n;i++){y+=(Math.random()*2-1-y)*.35;d[i]=y*Math.pow(1-i/n,3.2)}}r.buffer=b;g.gain.value=.55;w.gain.value=.22;g.connect(c);g.connect(r);r.connect(w);w.connect(c);c.connect(ac.destination);sortie=g}if(ac.state==='suspended')ac.resume();return ac}
function tampon(m){if(tampons[m])return tampons[m];const sr=ac.sampleRate,f=440*2**((m-69)/12),dur=Math.min(4,2.2+(76-m)*.05),n=sr*dur|0,b=ac.createBuffer(1,n,sr),d=b.getChannelData(0),B=.00035;
for(let h=1;h<=11;h++){const fh=f*h*Math.sqrt(1+B*h*h);if(fh>sr*.42)break;const am=Math.pow(h,-1.25)*(h===7?.35:1)*Math.exp(-h*(m-48)*.006),dec=(1.15+.62*h)*(f/330)**.35;const ec=Math.min(1,f/520)*.36;for(const de of[-ec,ec]){const c=2*Math.cos(2*Math.PI*(fh+de*h**.5)/sr);let y1=0,y2=-Math.sin(2*Math.PI*(fh+de*h**.5)/sr);for(let i=0;i<n;i++){const y=c*y1-y2;y2=y1;y1=y;const t=i/sr;d[i]+=y*am*.5*(.7*Math.exp(-dec*2.1*t)+.3*Math.exp(-dec*.55*t))}}}
let p=0,z=0;for(let i=0;i<sr*.03;i++){z+=(Math.random()*2-1-z)*.25;d[i]+=z*.35*Math.exp(-i/sr*170)}const at=sr*.0025;for(let i=0;i<at;i++)d[i]*=i/at;const fin=sr*.12;for(let i=0;i<fin;i++)d[n-1-i]*=i/fin;for(let i=0;i<n;i++)p=Math.max(p,Math.abs(d[i]));for(let i=0;i<n;i++)d[i]*=.8/p;return tampons[m]=b}
function son(m,force,quand,tenue){const s=ac.createBufferSource(),g=ac.createGain(),l=ac.createBiquadFilter(),pan=ac.createStereoPanner?ac.createStereoPanner():null;s.buffer=tampon(m);l.type='lowpass';l.frequency.value=900+force*6500;g.gain.setValueAtTime(force,quand);s.connect(l);l.connect(g);if(pan){pan.pan.value=Math.max(-.6,Math.min(.6,(m-70)/28));g.connect(pan);pan.connect(sortie)}else g.connect(sortie);s.start(quand);if(tenue)relache({g},quand+tenue);return{g}}
function relache(v,q){v.g.gain.cancelScheduledValues(q);v.g.gain.setTargetAtTime(0,q,.13)}
// les cordes : une par touche. Au début de la page on ne voit qu'elles, à la fin le clavier apparaît dessous
const X25=[],M25=[];for(let i=0;i<15;i++){X25.push((i+.5)/15);M25.push(60+12*(i/7|0)+DEG[i%7]);if(i<14&&![2,6].includes(i%7)){X25.push((i+1)/15);M25.push(61+12*(i/7|0)+DEG[i%7])}}
const lisse=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},rive=x=>.07+.13*lisse(x/.34)+.40*lisse((x-.26)/.46)+.10*lisse((x-.74)/.26);
const harpes=[...document.querySelectorAll('.cordes')].map(c=>({c,g:c.getContext('2d'),am:X25.map(()=>0),t0:X25.map(()=>0),lu:X25.map(()=>0),tenu:X25.map(()=>false),r:0,px:null}));
function dessineCordes(h,n){const q=h.c.getBoundingClientRect(),r=Math.min(devicePixelRatio||1,2),W=Math.round(q.width*r),H=Math.round(q.height*r);if(!W)return h.r=0;if(h.c.width!==W||h.c.height!==H){h.c.width=W;h.c.height=H}const g=h.g,sec=document.documentElement.dataset.vue==='securise';g.clearRect(0,0,W,H);
// la caisse, en courbe
g.beginPath();g.moveTo(0,H);for(let x=0;x<=1.0001;x+=.02)g.lineTo(x*W,(rive(x)-.045)*H);g.lineTo(W,H);g.closePath();g.fillStyle=sec?'rgba(255,255,255,.035)':'rgba(120,20,0,.085)';g.fill();
let vie=false;X25.forEach((x,i)=>{const t=(n-h.t0[i])/1000,e=calme?0:h.am[i]*Math.exp(-t*(1.5+i*.05)),X=x*W,y0=rive(x)*H,L=H-y0;h.lu[i]=h.tenu[i]?1:h.lu[i]*.94;if(e>.15||h.lu[i]>.01)vie=true;const d=e*r*Math.sin(t*(34+i*1.6));
g.beginPath();g.moveTo(X,y0);g.bezierCurveTo(X+d*1.33,y0+L*.33,X+d*1.33,y0+L*.67,X,H);g.lineWidth=(3.4-i*.085)*r;g.strokeStyle=sec?'rgba(214,255,238,.12)':'rgba(110,18,0,.17)';g.stroke();
if(h.lu[i]>.01){g.globalAlpha=h.lu[i];g.strokeStyle=sec?'#ddeb6a':'#fff1dc';g.stroke();g.globalAlpha=1}
g.beginPath();g.arc(X,y0,(4.6-i*.07)*r,0,7);g.fillStyle=h.lu[i]>.3?(sec?'#ddeb6a':'#fff1dc'):(sec?'rgba(214,255,238,.17)':'rgba(110,18,0,.24)');g.fill()});h.r=vie?requestAnimationFrame(k=>dessineCordes(h,k)):0}
const reveille=h=>{if(!h.r)h.r=requestAnimationFrame(k=>dessineCordes(h,k))};
function pince(h,i,force,eclat){h.am[i]=Math.min(15,force);h.t0[i]=performance.now();if(eclat)h.lu[i]=Math.max(h.lu[i],eclat);reveille(h)}
new ResizeObserver(()=>harpes.forEach(reveille)).observe(document.body);new MutationObserver(()=>harpes.forEach(reveille)).observe(document.documentElement,{attributes:true,attributeFilter:['data-vue']});document.fonts&&document.fonts.ready.then(()=>harpes.forEach(reveille));
addEventListener('pointermove',e=>{for(const h of harpes){const q=h.c.getBoundingClientRect(),y=(e.clientY-q.top)/q.height,x=(e.clientX-q.left)/q.width;if(y<0||y>1){h.px=null;continue}if(h.px!==null)X25.forEach((c,i)=>{if((h.px-c)*(x-c)<0&&y>rive(c))pince(h,i,3+Math.abs(x-h.px)*150,.28)});h.px=x}},{passive:true});
// le portrait s'assoit au piano quand on arrive en bas, et revient en haut ensuite
const p1=$('place1'),p2=$('place2');new IntersectionObserver(l=>{const v=l[l.length-1].isIntersecting,c=v?p2:p1;if(moi.parentNode!==c){if(v)p1.style.height=p1.offsetHeight+'px';c.appendChild(moi);if(!v)p1.style.height=''}},{rootMargin:'120px 0px'}).observe($('final'));
function enfonce(m){const b=K[m];if(!b)return null;b.classList.add('on');if(b.i!==undefined&&lt[b.i])lt[b.i].classList.add('on');const q=b.getBoundingClientRect(),i=M25.indexOf(m),h=harpes[1];regarder(q.left+q.width/2,q.top);h.tenu[i]=true;pince(h,i,11,1);return{i}}
function leve(m){const b=K[m];if(b){b.classList.remove('on');if(b.i!==undefined&&lt[b.i])lt[b.i].classList.remove('on')}const i=M25.indexOf(m);if(i>=0)harpes[1].tenu[i]=false}
// jouer au doigt ou à la souris, en glissant aussi
const doigts={};function touche(e){const b=document.elementFromPoint(e.clientX,e.clientY),t=b&&b.closest&&b.closest('#clav [data-m]');return t?+t.dataset.m:0}
function pose2(e){const m=touche(e),d=doigts[e.pointerId];if(d&&d.m===m)return;if(d)ote(e);if(!m)return doigts[e.pointerId]={m:0};audio();const q=K[m].getBoundingClientRect(),f=.45+.5*Math.min(1,(e.clientY-q.top)/q.height);doigts[e.pointerId]={m,v:son(m,f,ac.currentTime,0),u:enfonce(m)}}
function ote(e){const d=doigts[e.pointerId];if(d&&d.m){relache(d.v,ac.currentTime+.12);leve(d.m,d.u)}delete doigts[e.pointerId]}
clav.addEventListener('pointerdown',e=>{if(e.button)return;arreter();if(clav.hasPointerCapture&&e.target.hasPointerCapture&&e.target.hasPointerCapture(e.pointerId))e.target.releasePointerCapture(e.pointerId);pose2(e)});addEventListener('pointermove',e=>{if(doigts[e.pointerId])pose2(e)});for(const n of['pointerup','pointercancel'])addEventListener(n,ote);
// clavier de l'ordinateur : la rangée du milieu, par position
const PC='KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote'.split(' ').map((c,i)=>[c,60+12*(i/7|0)+DEG[i%7]]).concat([['KeyW',61],['KeyE',63],['KeyT',66],['KeyY',68],['KeyU',70],['KeyO',73],['KeyP',75]]),MP=Object.fromEntries(PC),bas2={};
addEventListener('keydown',e=>{const m=MP[e.code];if(!m||e.repeat||e.ctrlKey||e.metaKey||e.altKey||bas2[e.code])return;const q=clav.getBoundingClientRect();if(q.bottom<0||q.top>innerHeight)return;arreter();audio();bas2[e.code]={m,v:son(m,.75,ac.currentTime,0),u:enfonce(m)}});addEventListener('keyup',e=>{const d=bas2[e.code];if(d){relache(d.v,ac.currentTime+.12);leve(d.m,d.u);delete bas2[e.code]}});
// morceaux : [temps, note, durée, force] en doubles croches
let minut=[],voix=[],joue=null;function arreter(){if(!joue)return;minut.forEach(clearTimeout);minut=[];voix.forEach(v=>relache(v,ac.currentTime));voix=[];Object.keys(K).forEach(m=>leve(+m));joue.setAttribute('aria-pressed',false);joue=null}
function morceau(b,L,tempo){if(joue===b)return arreter();arreter();audio();joue=b;b.setAttribute('aria-pressed',true);L.forEach(n=>tampon(n[1]));const t0=ac.currentTime+.12;let fin=0;for(const[t,m,d,f]of L){const q=t*tempo,l=d*tempo;voix.push(son(m,f,t0+q,l));minut.push(setTimeout(()=>{const u=enfonce(m);minut.push(setTimeout(()=>leve(m,u),l*880))},(q+.12)*1000));fin=Math.max(fin,q+l)}minut.push(setTimeout(()=>{if(joue===b)arreter()},(fin+.6)*1000))}
const ELISE=(()=>{const R=[],A=(t,m,d,f=.62)=>R.push([t,m,d,f]),G=(t,a,b,c)=>[a,b,c].forEach((m,i)=>A(t+i,m,3.4-i*.6,.36)),theme=t=>[76,75,76,75,76,71,74,72].forEach((m,i)=>A(t+i,m,1.15,.5+.03*(i%2?0:2)+i*.012));
for(const p of[0,48]){theme(p);A(p+8,69,2.6,.68);G(p+8,45,52,57);A(p+11,60,1.1,.48);A(p+12,64,1.1,.52);A(p+13,69,1.1,.58);A(p+14,71,2.6,.68);G(p+14,40,52,56);A(p+17,64,1.1,.48);A(p+18,68,1.1,.52);A(p+19,71,1.1,.58);A(p+20,72,2.6,.7);G(p+20,45,52,57);A(p+23,64,1.1,.46);theme(p+24);A(p+32,69,2.6,.68);G(p+32,45,52,57);A(p+35,60,1.1,.48);A(p+36,64,1.1,.52);A(p+37,69,1.1,.58);A(p+38,71,2.6,.68);G(p+38,40,52,56);A(p+41,64,1.1,.48);A(p+42,72,1.1,.56);A(p+43,71,1.1,.54);A(p+44,69,p?7:3.4,.6);G(p+44,45,52,57)}return R})();
const NOM=[...Array(15)].map((_,i)=>[i*1.0+(i>7?1.4:0),60+12*(i/7|0)+DEG[i%7],i===14||i===7?3:1.3,.5+i*.022]).concat([[16.6,48,7,.4],[16.6,64,7,.5],[16.6,67,7,.5],[16.6,72,7,.55],[16.6,76,7,.5]]);
$('nom').onclick=()=>morceau($('nom'),NOM,.155);$('elise').onclick=()=>morceau($('elise'),ELISE,.215);
window.__piano={tampon:m=>{audio();return tampon(m)}}})();
$('mail').onclick=async()=>{try{await navigator.clipboard.writeText('nouamanelachhab@gmail.com');$('copie').textContent='Adresse copiée.'}catch(e){$('copie').textContent="Copie impossible ici : sélectionnez l'adresse."}};
