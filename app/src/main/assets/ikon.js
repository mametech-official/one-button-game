const IK={"🌐":"M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
"🗺":"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14","💡":"M9 18h6M10 21h4M12 3a6 6 0 00-3 11v1h6v-1a6 6 0 00-3-11z",
"⏭":"M5 5l9 7-9 7zM18 5v14","📅":"M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M8 15h3","🔊":"M4 9h4l5-4v14l-5-4H4zM16 9q3 3 0 6M19 6q6 6 0 12",
"🔇":"M4 9h4l5-4v14l-5-4H4zM16 9l6 6M22 9l-6 6","📤":"M12 15V3M7 8l5-5 5 5M5 13v8h14v-8",
"⭐":"M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2-5.6-3.2-5.6 3.2 1.3-6.2L3 9.5l6.3-.7z","🔥":"M12 3c1 5 6 6 6 11a6 6 0 01-12 0c0-3 2-4 3-6 0 2 1 3 2 3 1-2 1-5 1-8z",
"👑":"M3 8l5 4 4-7 4 7 5-4-2 11H5z","✋":"M12 4v9M7 9l5 5 5-5M5 20h14","🥁":"M9 18a3 3 0 11-6 0 3 3 0 016 0V5l12-2v13a3 3 0 11-6 0 3 3 0 016 0",
"👂":"M4 14v-2a8 8 0 0116 0v2M4 14h4v6H4zM16 14h4v6h-4z","👆":"M12 9a3 3 0 100 6 3 3 0 000-6zM12 3a9 9 0 100 18 9 9 0 000-18z",
"🏆":"M7 4h10v5a5 5 0 01-10 0zM7 6H3c0 4 2 5 5 5M17 6h4c0 4-2 5-5 5M12 14v4M8 20h8"};
const RE=new RegExp("("+Object.keys(IK).join("|")+")\\uFE0F?","u");
function cevir(n){
 if(n.nodeType===1){if(n.tagName!=="svg")[...n.childNodes].forEach(cevir);return}
 if(n.nodeType!==3||!n.parentNode)return;const m=n.data.match(RE);if(!m)return;
 const kalan=n.splitText(m.index);kalan.data=kalan.data.slice(m[0].length);
 const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 24 24");s.setAttribute("class","ik"+(m[1]==="⭐"||m[1]==="👑"?" dolu":""));
 s.innerHTML=`<path d="${IK[m[1]]}"/>`;n.parentNode.insertBefore(s,kalan);cevir(kalan)}
new MutationObserver(l=>l.forEach(r=>r.addedNodes.forEach(cevir))).observe(document.body,{childList:true,subtree:true});
cevir(document.body);
