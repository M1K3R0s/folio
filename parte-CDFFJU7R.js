import{d as j}from"./parte-V3EP574R.js";import"./parte-VC4I7E6C.js";var a=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,""),x=e=>e.map(l=>{if(l.t===`
`)return"<br/>";let n=a(l.t);return l.i&&(n=`<em>${n}</em>`),l.b&&(n=`<strong>${n}</strong>`),n}).join(""),y=(e,l,n,r="")=>`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="${n}" lang="${n}">
<head><meta charset="UTF-8"/><title>${a(e)}</title><link rel="stylesheet" type="text/css" href="stile.css"/></head>
<body${r?` class="${r}"`:""}>
${l}
</body>
</html>`,O=`body { margin: 0 5%; font-family: serif; line-height: 1.5; }
p { margin: 0; text-indent: 1.4em; text-align: justify; hyphens: auto; -webkit-hyphens: auto; }
p.primo, h1 + p, h2 + p, hr + p, .num + h1 + p { text-indent: 0; }
.num { margin: 3em 0 .4em; text-align: center; font-style: italic; text-indent: 0; }
h1 { margin: 0 0 2em; text-align: center; font-size: 1.6em; font-weight: bold; page-break-before: always; break-before: page; }
.num + h1 { page-break-before: avoid; break-before: avoid; }
.capitolo { page-break-before: always; break-before: page; }
h2 { margin: 1.6em 0 .8em; text-align: center; font-size: 1.15em; font-style: italic; font-weight: bold; }
h3 { margin: 1.2em 0 .4em; font-size: 1.05em; }
hr { border: 0; margin: 1.2em 0; text-align: center; height: 1.2em; }
hr:after { content: "*   *   *"; }
p.verso { text-indent: 0; margin: 0 0 1em; text-align: left; }
p.cp-int { text-indent: 0; margin: 1.2em 0 .4em; font-weight: bold; text-transform: uppercase; text-align: left; }
p.cp-azione { text-indent: 0; margin: 0 0 .6em; text-align: left; }
p.cp-pers { text-indent: 0; margin: 1em 0 0 38%; text-transform: uppercase; text-align: left; }
p.cp-paren { text-indent: 0; margin: 0 25% 0 30%; font-style: italic; text-align: left; }
p.cp-batt { text-indent: 0; margin: 0 20% .6em 22%; text-align: left; }
p.cp-trans { text-indent: 0; margin: .6em 0 1em; text-transform: uppercase; text-align: right; }
p.cp-didasc { text-indent: 0; margin: .3em 0 .6em 1.5em; font-style: italic; text-align: left; }
p.sep { text-align: center; text-indent: 0; margin: 1em 0; }
blockquote { margin: .8em 1.5em; }
blockquote p { text-indent: 0; }
ul, ol { margin: .6em 0 .6em 1.5em; padding: 0; }
.img { text-align: center; text-indent: 0; margin: 1em 0; }
.img img { max-width: 100%; max-height: 90vh; }
.frontespizio { text-align: center; }
.frontespizio h1 { margin-top: 30%; page-break-before: avoid; font-size: 2em; }
.frontespizio .autore { text-align: center; text-indent: 0; font-style: italic; font-size: 1.2em; }
.copertina { margin: 0; padding: 0; text-align: center; }
.copertina img { height: 100%; max-width: 100%; }
`;function L(e){return e?(e.file||[]).map(n=>`@font-face { font-family: "${e.famiglia}"; font-style: ${n.stile}; font-weight: ${n.peso}; src: url("font/${n.nome}") format("woff2"); }`).join(`
`)+`
`+O.replace("font-family: serif;",`font-family: "${e.famiglia}", ${e.riserva};`):O}function Z(e,l=new Map,{copertina:n=null,lingua:r="it",id:k=null,data:E=new Date,carattere:m=null}={}){let S=k||"urn:uuid:"+("10000000-1000-4000-8000"+-1e11).replace(/[018]/g,t=>(t^Math.random()*16>>t/4).toString(16)),c=[],f=[],$=[],d=[],h=new Map,B=t=>{let p=l.get(t);if(!p)return"";if(!h.has(t)){let s=`img/immagine${h.size+1}.jpg`;h.set(t,s),c.push({nome:"OEBPS/"+s,dati:p.dati}),f.push(`<item id="im${h.size}" href="${s}" media-type="image/jpeg"/>`)}return`<p class="img"><img src="${h.get(t)}" alt=""/></p>`};n&&(c.push({nome:"OEBPS/img/copertina.jpg",dati:n.dati}),f.push('<item id="cover-image" href="img/copertina.jpg" media-type="image/jpeg" properties="cover-image"/>'),c.push({nome:"OEBPS/copertina.xhtml",dati:y("Copertina",'<div class="copertina"><img src="img/copertina.jpg" alt="Copertina"/></div>',r,"copertina")}),f.push('<item id="copertina" href="copertina.xhtml" media-type="application/xhtml+xml"/>'),$.push('<itemref idref="copertina" linear="yes"/>')),e.frontespizio&&(c.push({nome:"OEBPS/frontespizio.xhtml",dati:y(e.titolo,`<div class="frontespizio"><h1>${a(e.titolo)}</h1>${e.autore?`<p class="autore">${a(e.autore)}</p>`:""}</div>`,r)}),f.push('<item id="frontespizio" href="frontespizio.xhtml" media-type="application/xhtml+xml"/>'),$.push('<itemref idref="frontespizio"/>')),e.capitoli.forEach((t,p)=>{let s=`capitolo${p+1}.xhtml`,o=[];e.numeri&&o.push(`<p class="num">${a(e.parte||"Capitolo")} ${t.n}</p>`),o.push(`<h1 id="c${p+1}">${a(t.titolo)}</h1>`),t.scene.forEach((v,U)=>{e.titoliScene&&v.titolo?o.push(`<h2>${a(v.titolo)}</h2>`):U>0&&o.push('<p class="sep">*&#160;&#160;&#160;*&#160;&#160;&#160;*</p>');let g=!0,u=null,b=!1,w=()=>u&&(o.push(`</${u}>`),u=null),P=()=>b&&(o.push("</blockquote>"),b=!1);for(let i of v.blocchi)if(i.tipo!=="li"&&w(),i.tipo!=="cit"&&P(),i.tipo==="img")o.push(B(i.id)),g=!0;else if(i.tipo==="p")o.push(`<p${g?' class="primo"':""}>${x(i.runs)}</p>`),g=!1;else if(i.tipo==="verso"||i.tipo.startsWith("cp-"))o.push(`<p class="${i.tipo}">${x(i.runs)}</p>`);else if(i.tipo==="cit")b||(o.push("<blockquote>"),b=!0),o.push(`<p>${x(i.runs)}</p>`),g=!1;else if(i.tipo==="h2"||i.tipo==="h3"||i.tipo==="campo")o.push(`<h3>${x(i.runs)}</h3>`),g=!0;else if(i.tipo==="li"){let z=i.ord?"ol":"ul";u!==z&&(w(),o.push(`<${z}>`),u=z),o.push(`<li>${x(i.runs)}</li>`)}w(),P()}),c.push({nome:"OEBPS/"+s,dati:y(t.titolo,`<section class="capitolo" epub:type="chapter">
${o.join(`
`)}
</section>`,r)}),f.push(`<item id="cap${p+1}" href="${s}" media-type="application/xhtml+xml"/>`),$.push(`<itemref idref="cap${p+1}"/>`),d.push({nome:s,titolo:e.numeri?`${t.n}. ${t.titolo}`:t.titolo})});let T=y("Indice",`<nav epub:type="toc" id="toc"><h1>Indice</h1><ol>${d.map(t=>`<li><a href="${t.nome}">${a(t.titolo)}</a></li>`).join("")}</ol></nav>${n||e.frontespizio?`<nav epub:type="landmarks" hidden="hidden"><ol>${n?'<li><a epub:type="cover" href="copertina.xhtml">Copertina</a></li>':""}${d.length?`<li><a epub:type="bodymatter" href="${d[0].nome}">Inizio</a></li>`:""}</ol></nav>`:""}`,r),C=`<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="${a(S)}"/><meta name="dtb:depth" content="1"/><meta name="dtb:totalPageCount" content="0"/><meta name="dtb:maxPageNumber" content="0"/></head>
<docTitle><text>${a(e.titolo)}</text></docTitle><navMap>${d.map((t,p)=>`<navPoint id="np${p+1}" playOrder="${p+1}"><navLabel><text>${a(t.titolo)}</text></navLabel><content src="${t.nome}"/></navPoint>`).join("")}</navMap></ncx>`,q=E.toISOString().replace(/\.\d+Z$/,"Z"),F=`<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid" xml:lang="${r}">
<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
<dc:identifier id="uid">${a(S)}</dc:identifier>
<dc:title>${a(e.titolo)}</dc:title>
${e.autore?`<dc:creator>${a(e.autore)}</dc:creator>`:""}
<dc:language>${r}</dc:language>
<meta property="dcterms:modified">${q}</meta>
${n?'<meta name="cover" content="cover-image"/>':""}
</metadata>
<manifest>
<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>
<item id="stile" href="stile.css" media-type="text/css"/>${(m&&m.file?m.file:[]).map((t,p)=>`
<item id="font${p+1}" href="font/${t.nome}" media-type="font/woff2"/>`).join("")}
${f.join(`
`)}
</manifest>
<spine toc="ncx">
${$.join(`
`)}
</spine>
</package>`,M=[{nome:"mimetype",dati:"application/epub+zip"},{nome:"META-INF/container.xml",dati:`<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`},{nome:"OEBPS/content.opf",dati:F},{nome:"OEBPS/nav.xhtml",dati:T},{nome:"OEBPS/toc.ncx",dati:C},{nome:"OEBPS/stile.css",dati:L(m)},...(m&&m.file?m.file:[]).map(t=>({nome:"OEBPS/font/"+t.nome,dati:t.dati})),...c];return j(M,E)}export{Z as creaEpub};
