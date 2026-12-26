const $=i=>document.getElementById(i),ar=n=>n.toLocaleString('ar-EG');
const opt=(e,all,a)=>$(e).innerHTML=`<option value="">${all}</option>`+a.map(([v,l])=>`<option value="${v}">${l}</option>`).join('');
const u=i=>[...new Set(D.map(d=>d[i]))].map(v=>[v,v]);
opt('c','كل المدن',u(1));opt('r','كل الطرق',u(3));opt('h','كل الأسباب',Object.entries(H));
function bars(id,sel,list,l){const m=Math.max(1,...list.map(a=>a[2]));$(id).innerHTML=list.sort((a,b)=>b[2]-a[2]).map(([v,n,c])=>`<button class="bar ${$(sel).value==v?'on':''}" data-s="${sel}" data-v="${v}"><span>${n}</span><span><i style="width:${c/m*100}%"></i></span><span>${ar(c)}</span></button>`).join('')}
let map,layer;if(window.L){map=L.map('map').setView([28.8,33.7],8);L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{attribution:'Tiles &copy; Esri',maxZoom:17}).addTo(map);['Reference/World_Transportation','Reference/World_Boundaries_and_Places'].forEach(r=>L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/'+r+'/MapServer/tile/{z}/{y}/{x}',{maxZoom:17}).addTo(map));layer=L.layerGroup().addTo(map);const base=n=>L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/'+n+'/MapServer/tile/{z}/{y}/{x}',{attribution:'Tiles &copy; Esri',maxZoom:17});const sat=L.layerGroup();map.eachLayer(l=>{if(l._url){map.removeLayer(l);sat.addLayer(l)}});sat.addTo(map);L.control.layers({'قمر صناعي':sat,'طبوغرافية':base('World_Topo_Map'),'شوارع':base('World_Street_Map')},null,{collapsed:false}).addTo(map)}else $('map').textContent='تعذر تحميل الخريطة، تأكد من الاتصال بالإنترنت';
const COL={v:'#e00000',s:'#ff8c00',j:'#f2c200',w:'#1e6fd0',a:'#2e9d46',p:'#8e44ad'};
const main=d=>d[5].includes('j')?'j':d[5].includes('s')&&d[0]!=1?'s':d[5][0];
let card=0,marks={};
const has=k=>d=>d[5].includes(k),road=r=>d=>d[3]==r;
const CARDS=()=>[['📍','إجمالي النقاط السوداء',()=>true,'#104c80'],['↪️','منحنيات خطرة',has('v'),'#c62828'],['🚧','غياب الفاصل أو الحواجز',has('s'),'#e65100'],['✖️','تقاطعات وفتحات عشوائية',has('j'),'#b7791f'],['🛣️','الطريق الدولي',road(I),'#1e6fd0'],['🌊','الطريق الساحلي',road(S),'#0288a7'],['🏘️','طرق داخل المدن',road('طريق داخلي'),'#6a4c93'],['🚸','عبور المشاة والإبل',d=>/[pa]/.test(d[5]),'#2e7d32'],['↔️','يحتاج توسعة ورفع كفاءة',has('w'),'#00796b'],['⚠️','إحداثيات تحتاج مراجعة',d=>!!d[8],'#8d6e00']];
const popup=d=>`<div class="pop"><b>نقطة ${ar(d[0])}: ${d[1]}</b><br>${d[2]}<br><b>الطريق:</b> ${d[3]}<br><b>الوصف:</b> ${d[4]}<br><b>السبب:</b> ${[...d[5]].map(k=>H[k]).join('، ')}<br><b>الخطورة:</b> خطرة<br><a href="https://www.google.com/maps?q=${d[6]},${d[7]}&t=k" target="_blank" rel="noopener">فتح على خرائط جوجل</a></div>`;
function light(d){document.querySelectorAll('#kpi .card').forEach((e,i)=>e.classList.toggle('hit',!!d&&i>0&&CARDS()[i][2](d)))}
function draw(){const c=$('c').value,r=$('r').value,h=$('h').value,q=$('q').value.trim(),C=CARDS();
const B=D.filter(d=>(!c||d[1]==c)&&(!r||d[3]==r)&&(!h||d[5].includes(h))&&(!q||(d[2]+d[4]).includes(q))),F=B.filter(C[card][2]);
$('kpi').innerHTML=C.map(([ic,l,f,col],i)=>{const v=B.filter(f).length;return`<button class="card ${i&&i==card?'on':''}" data-k="${i}" style="--a:${col}"><span class="t">${ic} ${l}</span><b>${ar(v)}</b><small>${i&&B.length?ar(Math.round(v/B.length*100))+'٪ من النقاط':'اضغط لعرض الكل'}</small></button>`}).join('');
bars('bc','c',u(1).map(([v])=>[v,v,F.filter(d=>d[1]==v).length]).filter(a=>a[2]));
bars('bh','h',Object.entries(H).map(([v,n])=>[v,n,F.filter(has(v)).length]).filter(a=>a[2]));
if(window.L){map.closePopup();layer.clearLayers();marks={};const pts=[],lab=$('lab').checked;
F.filter(d=>!d[8]).forEach(d=>{pts.push([d[6],d[7]]);const m=L.marker([d[6],d[7]],{icon:L.divIcon({className:'',iconSize:[26,26],html:`<div class="dot" style="background:${COL[main(d)]}">${ar(d[0])}</div>`})}).bindPopup(popup(d),{maxWidth:280}).addTo(layer);
if(lab)m.bindTooltip(`${d[1]}: ${H[main(d)]}`,{permanent:true,direction:d[0]%2?'left':'right',offset:[d[0]%2?-12:12,0],className:'lbl'});
m.on('popupopen',()=>light(d)).on('popupclose',()=>light());marks[d[0]]=m});
if(mode=='city'){layer.clearLayers();marks={};const g={};F.filter(d=>!d[8]).forEach(d=>(g[d[1]]=g[d[1]]||[]).push(d));
Object.entries(g).forEach(([n,a])=>{const at=[a.reduce((t,d)=>t+d[6],0)/a.length,a.reduce((t,d)=>t+d[7],0)/a.length],z=36+a.length*9;L.marker(at,{icon:L.divIcon({className:'',iconSize:[z,z],html:`<div class="bub" style="width:${z}px;height:${z}px">${ar(a.length)}</div>`})}).bindTooltip(n,{permanent:true,direction:'bottom',offset:[0,z/2],className:'lbl'}).on('click',()=>{$('c').value=n;setMode('pts')}).addTo(layer)})}
if(pts.length)map.fitBounds(pts,{padding:[50,50],maxZoom:11});home=pts}
step=-1}
let mode='pts',step=-1,home=[];
function setMode(m){mode=m;$('mp').classList.toggle('on',m=='pts');$('mc').classList.toggle('on',m=='city');draw()}
function go(k){if(!window.L)return;if(mode!='pts')setMode('pts');const ids=Object.keys(marks);if(!ids.length)return;step=step<0?(k>0?0:ids.length-1):(step+k+ids.length)%ids.length;const m=marks[ids[step]];map.closePopup();map.once('moveend',()=>m.openPopup());map.flyTo(m.getLatLng(),14,{duration:1.5})}
$('mp').onclick=()=>setMode('pts');$('mc').onclick=()=>setMode('city');$('next').onclick=()=>go(1);$('prev').onclick=()=>go(-1);
$('all').onclick=()=>{if(window.L&&home.length){map.closePopup();map.flyToBounds(home,{padding:[50,50],maxZoom:11})}};
$('full').onclick=()=>{const e=document.querySelector?document.querySelector('.mapcard'):null;if(!e)return;document.fullscreenElement?document.exitFullscreen():e.requestFullscreen()};
document.addEventListener('fullscreenchange',()=>window.L&&setTimeout(()=>map.invalidateSize(),200));
$('lab').onchange=draw;
document.addEventListener('click',e=>{const k=e.target.closest('[data-k]');if(k){const i=+k.dataset.k;card=card==i?0:i;draw()}});
['c','r','h','q'].forEach(i=>$(i).oninput=draw);$('x').onclick=()=>{card=0;['c','r','h','q'].forEach(i=>$(i).value='');draw()};
document.addEventListener('click',e=>{const b=e.target.closest('.bar');if(b){const s=$(b.dataset.s);s.value=s.value==b.dataset.v?'':b.dataset.v;draw()}});
draw();
