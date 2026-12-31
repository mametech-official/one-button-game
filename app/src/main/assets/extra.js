const $$=(h,css,f)=>{const e=document.createElement("button");e.innerHTML=h;e.className=css;e.onclick=f;return e};
const al=(k,v)=>{try{return JSON.parse(localStorage[k])}catch(e){return v}};
const yaz=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch(e){}};
let yildiz=al("y",{}),acik=al("a",kayit),hak=al("h",5),sessiz=al("s",false),boss=0,gun=null,oran=1,zaman=[];
let mod=al("z",1);const hizla=()=>window.hiz=[1.6,1,.65][mod];hizla();
const AD={tr:["Kolay","Normal","Zor"],en:["Easy","Normal","Hard"],es:["Fácil","Normal","Difícil"],pt:["Fácil","Normal","Difícil"],fr:["Facile","Normal","Difficile"],de:["Leicht","Normal","Schwer"],ru:["Легко","Обычно","Сложно"],ar:["سهل","عادي","صعب"],hi:["आसान","सामान्य","कठिन"],zh:["简单","普通","困难"]};
const eskiBasla=basla,eskiBitir=bitir,eskiCiz=ciz,eskiCal=cal,gercek=Math.random;
ciz=o=>{oran=o;eskiCiz(o)};
cal=(f,s)=>{if(!sessiz)eskiCal(f,s)};
const nota=[262,330,392,523,392,330,294,370];let n=0;
setInterval(()=>{if(durum!=="menu"&&!document.hidden&&ses)cal(nota[n++%8]/2,.3)},420);

const rast=()=>B[30+Math.floor(Math.random()*100)];
basla=()=>{
 const b=$("btn");b.style.transform="";$("alt").textContent="";
 if(gun){ozelSoru(gun.q[gun.n],1);$("ust").textContent=`📅 ${gun.n+1}/10`;return}
 if(i%10===9&&i!==19){boss=boss||3;ozelSoru(rast(),.8);$("ust").textContent="👑".repeat(boss);return}
 boss=0;
 if(i>9&&i%10===3)return tut();
 if(i>9&&i%10===6)return ritim();
 eskiBasla();
 if(i>9&&i%10===5)b.innerHTML=`<span style="display:inline-block;transform:scaleX(-1)">${b.innerHTML}</span>`;
};
function ozelSoru(q,carpan){const asil=B[i],x=q.uret?q.uret():q;B[i]=[x[0],x[1],x[2]*carpan,x[3]];eskiBasla();B[i]=asil}
function hazirla(yazi,c){temizle();ust();ciz(1);$("btn").className="";ekran(yazi);say=0;soru=[yazi,c];durum="ozel"}
function tut(){const s=2+Math.floor(Math.random()*(2+i/30));hazirla(`✋\n${s}s`,s);
 $("btn").onpointerdown=()=>{if(durum!=="ozel")return;const a=Date.now();cal(400,.2);
  $("btn").onpointerup=$("btn").onpointercancel=()=>{$("btn").onpointerup=$("btn").onpointercancel=null;if(durum!=="ozel")return;const g=(Date.now()-a)/1000;say=g.toFixed(1);bitir(Math.abs(g-s)<[.7,i>80?.35:.5,.25][mod])}}}
function ritim(){const k=3+Math.floor(i/45),ara=[];for(let j=1;j<k;j++)ara.push(gercek()<.5?350:700);
 hazirla("🥁 👂",k);durum="bekle";let z=600;
 [0,...ara].forEach(a=>{z+=a;setTimeout(()=>{if(soru[1]===k){cal(520,.12);$("btn").animate([{filter:"brightness(2.5)"},{filter:"none"}],250)}},z)});
 t=setTimeout(()=>{ekran("🥁 👆");durum="ozel";zaman=[];
  $("btn").onpointerdown=()=>{if(durum!=="ozel")return;zaman.push(Date.now());cal(520,.12);$("alt").textContent="●".repeat(zaman.length);
   if(zaman.length===k){say="🥁";bitir(ara.every((a,j)=>Math.abs(zaman[j+1]-zaman[j]-a)<[300,220,160][mod]))}}},z+400)}
$("btn").addEventListener("pointerdown",()=>{if(durum==="oyun"&&!gun&&i>9&&i%10===8)$("btn").style.transform=`translate(${gercek()*90-45}px,${gercek()*120-60}px) scale(.8)`});

bitir=dogru=>{
 $("btn").onpointerdown=$("btn").onpointerup=null;
 if(gun){temizle();durum="bekle";if(dogru)gun.p++;ekran(dogru?"✓":"✗");if(++gun.n<10){t=setTimeout(basla,700);return}
  const p=gun.p;gun=null;durum="menu";ekran(`📅\n${p}/10\n▶`);$("alt").innerHTML="";$("alt").appendChild($$("📤","yuv",()=>{const m=`One Button 📅 ${p}/10 ⭐`;window.Android?Android.paylas(m):navigator.share&&navigator.share({text:m})}));return}
 if(boss){if(dogru&&--boss){temizle();durum="bekle";ekran("✓");t=setTimeout(basla,500);return}if(!dogru)boss=3;else{hak+=2;yaz("h",hak)}}
 if(dogru){yildiz[i]=Math.max(yildiz[i]||0,oran>.5?3:oran>.25?2:1);acik=Math.max(acik,Math.min(i+1,B.length-1));yaz("y",yildiz);yaz("a",acik)}
 if(!dogru&&mod===2&&!boss&&i>0){i--;kayit=i;kaydet()}
 eskiBitir(dogru);if(dogru)$("alt").textContent="⭐".repeat(yildiz[i-1]||3);
};
function don(){temizle();gun=null;boss=0;Math.random=gercek;durum="menu";$("btn").onpointerdown=null;$("btn").className="";$("btn").style.transform="";ciz(1);ekran("▶\n"+T(1))}

const alt=document.createElement("div");alt.id="araclar";document.body.appendChild(alt);
const harcat=m=>{if(hak<m||durum==="menu"||durum==="bekle"||gun||boss)return false;hak-=m;yaz("h",hak);ciz2();return true};
function ciz2(){alt.innerHTML="";
 alt.appendChild($$("🗺️","yuv",harita));
 alt.appendChild($$("💡"+hak,"yuv",()=>{if(harcat(1))$("alt").textContent="= "+soru[1]+(i%10===3&&i>9?"s":"")}));
 alt.appendChild($$("⏭️","yuv",()=>{if(harcat(3))bitir(true)}));
 alt.appendChild($$("📅","yuv",()=>{don();let h=+new Date().toISOString().slice(0,10).replace(/-/g,"");const r=()=>(h=(h*48271)%2147483647)/2147483647;
  Math.random=r;const q=[...Array(10)].map(()=>{const x=rast().uret(),o=x[3]&&x[3]();return[x[0],x[1],x[2],o&&(()=>o)]});Math.random=gercek;
  gun={n:0,p:0,q:q.map(x=>({uret:()=>x}))};basla()}));
 alt.appendChild($$(sessiz?"🔇":"🔊","yuv",()=>{sessiz=!sessiz;yaz("s",sessiz);ciz2()}))}
function harita(){don();const d=$("dil");d.className="harita";d.style.display="grid";d.innerHTML="";
 for(let j=0;j<=acik;j++)d.appendChild($$(`${j%10===9&&j!==19?"👑":j+1}<small>${"⭐".repeat(yildiz[j]||0)}</small>`,"dugum",()=>{d.style.display="none";i=kayit=j;don();durum="bekle";t=setTimeout(basla,200)}))}

dilSec=()=>{don();const d=$("dil"),K=Object.keys(L),ad=360/K.length;let aci=-K.indexOf(dil||"tr")*ad,son=null;
 d.className="cark";d.style.display="flex";d.innerHTML='<div id="ok">▼</div><div id="teker"></div>';const w=$("teker");
 const el=K.map(k=>{const e=document.createElement("b");e.textContent=L[k][0];w.appendChild(e);return e});
 const sec=()=>((Math.round(-aci/ad)%K.length)+K.length)%K.length;
 const orta=$$("","orta",()=>{dil=K[sec()];try{localStorage.d=dil}catch(e){}d.style.display="none";bas()});w.appendChild(orta);
 const z=document.createElement("div");z.id="zor";d.appendChild(z);
 const zciz=()=>{z.innerHTML="";const k=dil||K[sec()];[0,1,2].forEach(m=>z.appendChild($$("⭐".repeat(m+1)+"<small>"+AD[K[sec()]][m]+"</small>",m===mod?"secili":"",()=>{mod=m;yaz("z",m);hizla();zciz()})))};
 const guncel=()=>{const R=w.clientWidth*.38;el.forEach((e,j)=>{const a=(j*ad+aci-90)*Math.PI/180;e.style.transform=`translate(-50%,-50%) translate(${Math.cos(a)*R}px,${Math.sin(a)*R}px) scale(${j===sec()?1.35:.9})`;e.className=j===sec()?"sec":""});orta.innerHTML=L[K[sec()]][0]+"<br>✓";zciz()};
 const acisi=e=>{const r=w.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};
 let bas0=null,yol=0;w.onpointerdown=e=>{if(!orta.contains(e.target)){bas0=el.indexOf(e.target);yol=0;son=acisi(e);w.setPointerCapture(e.pointerId)}};
 w.onpointermove=e=>{if(son===null)return;const a=acisi(e),once=sec();const fark=((a-son+540)%360)-180;aci+=fark;yol+=Math.abs(fark);son=a;if(once!==sec()){cal(700,.05);titre(10)}guncel()};
 w.onpointerup=w.onpointercancel=e=>{if(son===null)return;son=null;if(e.type==="pointerup"&&yol<6&&bas0>=0){aci=-bas0*ad;guncel();cal(700,.05);return}aci=Math.round(aci/ad)*ad;guncel()};guncel()};
$("g").onclick=dilSec;ciz2();dil||dilSec();

const c=document.createElement("canvas");c.id="gok";document.body.prepend(c);const x=c.getContext("2d");
c.width=innerWidth;c.height=innerHeight;
const y=[...Array(60)].map(()=>[gercek()*c.width,gercek()*c.height,gercek()*3+1]);
(function akis(){x.clearRect(0,0,c.width,c.height);for(const p of y){p[1]-=p[2]*.25;if(p[1]<0)p[1]=c.height;x.fillStyle=`rgba(255,255,255,${p[2]/7})`;x.beginPath();x.arc(p[0],p[1],p[2]*1.4,0,7);x.fill()}requestAnimationFrame(akis)})();

// yeni soru türleri (dilden bağımsız)
function yeniSoru(tur){const z=Math.min(7,Math.floor((i-30)/14)),r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
 if(tur===2){const f=r(2,3),a=r(1,4),d=[0,1,2,3].map(k=>a+k*f),g=r(1,3),c=d[g];d[g]="?";return[d.join(", "),c,6-z*.3+c*.25]}
 const set=tur?["▲","■","●","◆"]:["↑","↓","←","→"],hedef=set[r(0,3)],n=r(2,4+Math.floor(z/2)),a=Array(n).fill(hedef);
 for(let k=8+z*2-n;k>0;k--)a.splice(r(0,a.length),0,set.filter(x=>x!==hedef)[r(0,2)]);
 return[`${hedef} = ?\n${a.join(" ")}`,n,7-z*.35+n*.25]}
const onceki=basla;
basla=()=>{if(!gun&&i>=30&&(i%10===1||i%10===4||i%10===7)){boss=0;$("btn").style.transform="";$("alt").textContent="";return ozelSoru(yeniSoru(i%10===1?0:i%10===4?1:2),1)}onceki()};
function geri(){if($("dil").style.display!=="none"&&$("dil").style.display){$("dil").style.display="none";don();return true}if(durum!=="menu"){don();return true}return false}
