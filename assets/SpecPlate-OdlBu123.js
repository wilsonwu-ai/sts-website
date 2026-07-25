import{f as $}from"./vendor-BnRL3cnV.js";import{b as v}from"./index-CZ_ciIOP.js";const b={Lead:{fill:"#8f8f98",hatch:"#b9b9c2",name:"Pb"},Zinc:{fill:"#a8adb4",hatch:"#cdd2d8",name:"Zn"},Steel:{fill:"#7e8794",hatch:"#a7b1bd",name:"Fe"}},x="#0c0c0f",k="#6d7079",m="#e8483f",w="#a8abb3",L={Standard:{lip:15,hook:13,throat:7.5,tip:4,tilt:0},AW:{lip:22,hook:9,throat:5,tip:8,tilt:-6},MC:{lip:12,hook:16,throat:9,tip:3,tilt:4},T:{lip:19,hook:11,throat:6.5,tip:11,tilt:0,tee:!0},FN:{lip:26,hook:8,throat:4.2,tip:5,tilt:-10},IAW:{lip:20,hook:19,throat:5.5,tip:6,tilt:2}},h=t=>String(t??"").replace(/[<>&]/g,"");function A(t,{min:s=26,max:o=96}={}){const i=(Math.max(3,Math.min(90,Number(t)||12))-3)/87;return s+Math.pow(i,.72)*(o-s)}function d(t,s,o=45){return`<pattern id="${t}" width="7" height="7" patternTransform="rotate(${o})" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="7" stroke="${s}" stroke-width="1.1" opacity="0.55"/>
  </pattern>`}function S(t,s,o){const a=L[t]||L.Standard,i=74,n=34,e=i-a.throat-9;return{d:[`M ${n} ${i}`,`L ${n-a.hook} ${i-2}`,`L ${n-a.hook-2} ${e+a.tip}`,`L ${n-a.hook+5} ${e}`,`L ${n+a.lip} ${e+a.tilt*.4}`,`L ${n+s} ${e+5+a.tilt*.5}`,`Q ${n+s+8} ${i-10} ${n+s} ${i-3}`,`L ${n+4} ${i+2}`,"Z"].join(" "),baseY:i,top:e,x0:n,strokeWidth:o?2:1.2}}function E(t,s){const o=b[t.material]||b.Steel,a=!!t.coated,i=A(t.grams??(t.sizeValue||1)*28),{d:n,baseY:e,top:r,x0:l,strokeWidth:c}=S(t.clipProfile,i,a),g=`mh-${t.sku.replace(/[^a-z0-9]/gi,"")}`,f=`rh-${t.sku.replace(/[^a-z0-9]/gi,"")}`,p=`
    <path d="M 0 ${e} L ${l-4} ${e} L ${l-4} ${r-6} L ${l-14} ${r-6} L ${l-14} ${e+34} L 0 ${e+34} Z"
          fill="url(#${f})" stroke="${k}" stroke-width="1"/>`,y=`
    <path d="${n}" fill="url(#${g})" stroke="${o.hatch}" stroke-width="${c}"
          stroke-linejoin="round"/>`;return s==="B"?`<svg viewBox="18 34 66 66" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <defs>${d(g,o.hatch)}${d(f,k,-45)}</defs>
      <rect x="0" y="0" width="200" height="200" fill="${x}"/>
      ${p}${y}
    </svg>`:`<svg viewBox="0 0 200 168" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Section drawing of ${h(t.name)}">
    <defs>${d(g,o.hatch)}${d(f,k,-45)}</defs>
    <rect x="0" y="0" width="200" height="168" fill="${x}"/>
    <g transform="translate(6 18) scale(1.28)">
    ${p}${y}
    <line x1="${l}" y1="${e+16}" x2="${l+i}" y2="${e+16}" stroke="${m}" stroke-width="1"/>
    <line x1="${l}" y1="${e+12}" x2="${l}" y2="${e+20}" stroke="${m}" stroke-width="1"/>
    <line x1="${l+i}" y1="${e+12}" x2="${l+i}" y2="${e+20}" stroke="${m}" stroke-width="1"/>
    <text x="${l+i/2}" y="${e+29}" fill="${m}" font-size="9"
          font-family="ui-monospace, monospace" text-anchor="middle">${h(t.sizeLabel)}</text>
    </g>
    <text x="7" y="13" fill="${w}" font-size="7.5" font-family="ui-monospace, monospace"
          letter-spacing="0.6">RIM FLANGE</text>
    <text x="193" y="13" fill="${w}" font-size="7.5" font-family="ui-monospace, monospace"
          letter-spacing="0.6" text-anchor="end">${h(t.clipProfile)} CLIP</text>
  </svg>`}function N(t,s){var p,y;const o=t.color==="Black"?"#26272b":t.color==="Silver"?"#b9bec6":"#8d9199",a=(p=t.tape)!=null&&p.includes("White")?"#e9e7e0":(y=t.tape)!=null&&y.includes("Norton")?"#1f3f73":"#2f6fb5",i=t.profile==="Low Profile",n=i?13:19,e=s==="B"?5:9,r=17,l=20,c=62,g=Array.from({length:e},(P,u)=>`<rect x="${l+u*(r+1.5)}" y="${c-n}" width="${r}" height="${n}" rx="1.5"
       fill="${o}" stroke="${o}" stroke-width="0.8"/>`).join(""),f=`<rect x="${l-4}" y="${c}" width="${e*(r+1.5)+8}" height="6" rx="1"
      fill="${a}" opacity="0.9"/>`;return s==="B"?`<svg viewBox="10 36 ${e*(r+1.5)+20} ${e*(r+1.5)+20}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <rect x="0" y="0" width="300" height="300" fill="${x}"/>${g}${f}
    </svg>`:`<svg viewBox="0 0 200 168" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Drawing of ${h(t.name)}">
    <rect x="0" y="0" width="200" height="168" fill="${x}"/>
    ${g}${f}
    <text x="6" y="18" fill="${w}" font-size="7.5" font-family="ui-monospace, monospace">
      ${h(i?"LOW PROFILE":"STANDARD PROFILE")}</text>
    <text x="194" y="18" fill="${w}" font-size="7.5" font-family="ui-monospace, monospace" text-anchor="end">
      ${h(t.tape||"")}</text>
    <text x="${l}" y="${c+22}" fill="${m}" font-size="9" font-family="ui-monospace, monospace">
      ${h(t.sizeLabel)} SEGMENTS</text>
  </svg>`}function I(t,s){const o=t.subcategory==="tpms",a=parseInt(String(t.sku).replace(/\D/g,""),10)||413,i=26+Math.min(46,a%100/100*46),n=100,e=96,r=`
    <rect x="${n-6}" y="${e-i}" width="12" height="${i}" rx="3" fill="#2b2d33" stroke="#585c66" stroke-width="1"/>
    <rect x="${n-12}" y="${e-8}" width="24" height="10" rx="3" fill="#3a3d45" stroke="#585c66" stroke-width="1"/>
    <rect x="${n-5}" y="${e-i-8}" width="10" height="9" rx="2" fill="#b08d3a" stroke="#d8b45c" stroke-width="1"/>`,l=o?`<rect x="${n+8}" y="${e-14}" width="34" height="17" rx="3" fill="#1f2126" stroke="#585c66" stroke-width="1"/>`:"";return s==="B"?`<svg viewBox="${n-34} ${e-i-16} 68 68" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <rect x="0" y="0" width="300" height="300" fill="${x}"/>${r}${l}
    </svg>`:`<svg viewBox="0 0 200 168" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Drawing of ${h(t.name)}">
    <rect x="0" y="0" width="200" height="168" fill="${x}"/>
    <line x1="30" y1="${e+2}" x2="170" y2="${e+2}" stroke="${k}" stroke-width="2"/>
    ${r}${l}
    <text x="6" y="18" fill="${w}" font-size="7.5" font-family="ui-monospace, monospace">
      ${h(o?"TPMS VALVE":"TIRE VALVE")}</text>
    <text x="194" y="18" fill="${w}" font-size="7.5" font-family="ui-monospace, monospace" text-anchor="end">
      ${h(t.sku)}</text>
  </svg>`}function M(t,s){if(!t.hex||!t.thread)return null;const a=16+((parseFloat(t.hex)||19)-16)*2.4,i=100,n=62,e=Array.from({length:6},(c,g)=>{const f=Math.PI/180*(60*g-30);return`${(i+a*Math.cos(f)).toFixed(1)},${(n+a*Math.sin(f)).toFixed(1)}`}).join(" "),r=parseFloat(String(t.thread).split("x")[0])||12,l=`
    <polygon points="${e}" fill="#6f7681" stroke="#9aa2ae" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="${i}" cy="${n}" r="${r*.62}" fill="${x}" stroke="#9aa2ae" stroke-width="1.2"/>`;if(s==="B"){const c=a+8;return`<svg viewBox="${i-c} ${n-c} ${c*2} ${c*2}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <rect x="0" y="0" width="300" height="300" fill="${x}"/>${l}
    </svg>`}return`<svg viewBox="0 0 200 168" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Drawing of ${h(t.name)}">
    <rect x="0" y="0" width="200" height="168" fill="${x}"/>
    ${l}
    <line x1="${i-a}" y1="${n+a+14}" x2="${i+a}" y2="${n+a+14}" stroke="${m}" stroke-width="1"/>
    <text x="${i}" y="${n+a+27}" fill="${m}" font-size="9" font-family="ui-monospace, monospace"
          text-anchor="middle">${h(t.hex)} HEX</text>
    <text x="194" y="18" fill="${w}" font-size="7.5" font-family="ui-monospace, monospace" text-anchor="end">
      ${h(t.thread)}</text>
  </svg>`}function T(t,s="A"){if(!t)return null;switch(t.category){case"clip-on-wheel-weights":return E(t,s);case"adhesive-wheel-weights":return N(t,s);case"tpms-and-valves":return I(t,s);case"lug-nuts":return M(t,s);default:return null}}function j(t,s){return s==="photo"?t.name:t.category==="clip-on-wheel-weights"?`SECTION · ${t.clipProfile} CLIP-ON`:t.category==="adhesive-wheel-weights"?`${t.profile||"ADHESIVE"} SEGMENTS`:t.category==="tpms-and-valves"?t.subcategory==="tpms"?"TPMS VALVE":"TIRE VALVE":"LUG NUT"}function B(t){return[t.material&&`MATERIAL ${t.material.toUpperCase()}`,t.coating&&`FINISH ${t.coating.toUpperCase()}`,t.hex&&`HEX ${t.hex}`,t.thread&&`THREAD ${t.thread}`,t.packQty&&`PACK ${t.packQty} ${t.packUnit==="strips"?"STRIPS":"PCS"} / ${t.uom==="piece"?"BAG":t.packUnit==="roll"?"ROLL":"BOX"}`].filter(Boolean)}function R({product:t,tier:s="A",photo:o=null,className:a=""}){const i=o?null:T(t,s),n=j(t,o?"photo":s),e=s==="A"?B(t):[];return $.jsxs("figure",{className:`plate plate--${s.toLowerCase()} ${a}`,children:[s==="A"&&$.jsxs("figcaption",{className:"plate__caption mono",children:[$.jsx("span",{children:n}),$.jsx("span",{className:"plate__sku",children:t.sku})]}),$.jsx("div",{className:"plate__frame",children:o?$.jsx("img",{src:v(o),alt:t.name,loading:"lazy"}):i?$.jsx("div",{className:"plate__art",dangerouslySetInnerHTML:{__html:i}}):$.jsxs("div",{className:"plate__blank",children:[$.jsx("img",{src:v("brand/sts-badge-512.png"),alt:"",width:"96",height:"96"}),$.jsx("span",{className:"mono",children:t.sku})]})}),e.length>0&&$.jsx("div",{className:"plate__specs mono",children:e.map(r=>$.jsx("span",{children:r},r))})]})}export{R as S};
