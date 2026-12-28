import{t as e}from"./chunk-JWPE2WC7.mEUpO1YD.js";import{Ft as t,J as x,Mn as r,Mt as i,Pn as a,Q as o,Sn as s,Wn as c,Xt as l,Yt as u,_n as d,fn as f,hn as p,jn as m,qn as h,vn as g,xn as _,yn as v}from"./mermaid.core.BavPH9kZ.js";import{t as y}from"./ordinal.BAxfPAgN.js";import{t as b}from"./arc.DXkxc9ot.js";import{n}from"./mermaid-parser.core.Ragf4r9m.js";function S(e,t){return t<e?-1:t>e?1:t>=e?0:NaN}function C(e){return e}var w=d.pie,T={sections:new Map,showData:!1,config:w},E=T.sections,D=T.showData,O=structuredClone(w),k={getConfig:h(()=>structuredClone(O),`getConfig`),clear:h(()=>{E=new Map,D=T.showData,f()},`clear`),setDiagramTitle:a,getDiagramTitle:s,setAccTitle:r,getAccTitle:v,setAccDescription:m,getAccDescription:g,addSection:h(({label:e,value:t})=>{if(t<0)throw Error(`"${e}" has invalid value: ${t}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);E.has(e)||(E.set(e,t),c.debug(`added new section: ${e}, with value: ${t}`))},`addSection`),getSections:h(()=>E,`getSections`),setShowData:h(e=>{D=e},`setShowData`),getShowData:h(()=>D,`getShowData`)},A=h((t,x)=>{e(t,x),x.setShowData(t.showData),t.sections.map(x.addSection)},`populateDb`),j={parse:h(async e=>{let t=await n(`pie`,e);c.debug(t),A(t,k)},`parse`)},M=h(e=>`
  .pieCircle{
    stroke: ${e.pieStrokeColor};
    stroke-width : ${e.pieStrokeWidth};
    opacity : ${e.pieOpacity};
  }
  .pieCircle.highlighted{
    scale: 1.05;
    opacity: 1;
  }
  .pieCircle.highlightedOnHover:hover{
    transition-duration: 250ms;
    scale: 1.05;
    opacity: 1;
  }
  .pieOuterCircle{
    stroke: ${e.pieOuterStrokeColor};
    stroke-width: ${e.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${e.pieTitleTextSize};
    fill: ${e.pieTitleTextColor};
    font-family: ${e.fontFamily};
  }
  .slice {
    font-family: ${e.fontFamily};
    fill: ${e.pieSectionTextColor};
    font-size:${e.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${e.pieLegendTextColor};
    font-family: ${e.fontFamily};
    font-size: ${e.pieLegendTextSize};
  }
`,`getStyles`),N=h(e=>{let x=[...e.values()].reduce((e,t)=>e+t,0),r=[...e.entries()].map(([e,t])=>({label:e,value:t})).filter(e=>e.value/x*100>=1);return function(){var e=C,x=S,r=null,i=l(0),a=l(u),o=l(0);function s(s){var c,l=(s=t(s)).length,d,f,p=0,m=Array(l),h=Array(l),g=+i.apply(this,arguments),_=Math.min(u,Math.max(-u,a.apply(this,arguments)-g)),v,y=Math.min(Math.abs(_)/l,o.apply(this,arguments)),b=y*(_<0?-1:1),n;for(c=0;c<l;++c)(n=h[m[c]=c]=+e(s[c],c,s))>0&&(p+=n);for(x==null?r!=null&&m.sort(function(e,t){return r(s[e],s[t])}):m.sort(function(e,t){return x(h[e],h[t])}),c=0,f=p?(_-l*b)/p:0;c<l;++c,g=v)d=m[c],n=h[d],v=g+(n>0?n*f:0)+b,h[d]={data:s[d],index:c,value:n,startAngle:g,endAngle:v,padAngle:y};return h}return s.value=function(t){return arguments.length?(e=typeof t==`function`?t:l(+t),s):e},s.sortValues=function(e){return arguments.length?(x=e,r=null,s):x},s.sort=function(e){return arguments.length?(r=e,x=null,s):r},s.startAngle=function(e){return arguments.length?(i=typeof e==`function`?e:l(+e),s):i},s.endAngle=function(e){return arguments.length?(a=typeof e==`function`?e:l(+e),s):a},s.padAngle=function(e){return arguments.length?(o=typeof e==`function`?e:l(+e),s):o},s}().value(e=>e.value).sort(null)(r)},`createPieArcs`),P={parser:j,db:k,renderer:{draw:h((e,t,r,a)=>{c.debug(`rendering pie chart
`+e);let s=a.db,l=_(),u=x(s.getConfig(),l.pie),d=i(t),f=d.append(`g`);f.attr(`transform`,`translate(225,225)`);let{themeVariables:m}=l,[h]=o(m.pieOuterStrokeWidth);h??=2;let g=u.legendPosition,v=u.textPosition,n=u.donutHole>0&&u.donutHole<=.9?u.donutHole:0,S=b().innerRadius(n*185).outerRadius(185),C=b().innerRadius(185*v).outerRadius(185*v),w=f.append(`g`);w.append(`circle`).attr(`cx`,0).attr(`cy`,0).attr(`r`,185+h/2).attr(`class`,`pieOuterCircle`);let T=s.getSections(),E=N(T),D=[m.pie1,m.pie2,m.pie3,m.pie4,m.pie5,m.pie6,m.pie7,m.pie8,m.pie9,m.pie10,m.pie11,m.pie12],O=0;T.forEach(e=>{O+=e});let k=E.filter(e=>(e.data.value/O*100).toFixed(0)!==`0`),A=y(D).domain([...T.keys()]);w.selectAll(`mySlices`).data(k).enter().append(`path`).attr(`d`,S).attr(`fill`,e=>A(e.data.label)).attr(`class`,e=>{let t=`pieCircle`;return u.highlightSlice===`hover`?t+=` highlightedOnHover`:u.highlightSlice===e.data.label&&(t+=` highlighted`),t}),w.selectAll(`mySlices`).data(k).enter().append(`text`).text(e=>(e.data.value/O*100).toFixed(0)+`%`).attr(`transform`,e=>`translate(`+C.centroid(e)+`)`).style(`text-anchor`,`middle`).attr(`class`,`slice`);let j=f.append(`text`).text(s.getDiagramTitle()).attr(`x`,0).attr(`y`,-200).attr(`class`,`pieTitleText`),M=[...T.entries()].map(([e,t])=>({label:e,value:t})),P=f.selectAll(`.legend`).data(M).enter().append(`g`).attr(`class`,`legend`);P.append(`rect`).attr(`width`,18).attr(`height`,18).style(`fill`,e=>A(e.label)).style(`stroke`,e=>A(e.label)),P.append(`text`).attr(`x`,22).attr(`y`,14).text(e=>s.getShowData()?`${e.label} [${e.value}]`:e.label);let F=Math.max(...P.selectAll(`text`).nodes().map(e=>e?.getBoundingClientRect().width??0)),I=450,L=490,R=M.length*22;switch(g){case`center`:P.attr(`transform`,(e,t)=>{let x=22*M.length/2,r=-F/2-22,i=t*22-x;return`translate(`+r+`,`+i+`)`});break;case`top`:I+=R,P.attr(`transform`,(e,t)=>`translate(${-F/2-22}, ${t*22-185})`),w.attr(`transform`,()=>`translate(0, ${R+22})`);break;case`bottom`:I+=R,P.attr(`transform`,(e,t)=>{let x=-F/2-22,r=t*22- -207;return`translate(`+x+`,`+r+`)`});break;case`left`:L+=22+F,P.attr(`transform`,(e,t)=>{let x=22*M.length/2;return`translate(-207,`+(t*22-x)+`)`}),w.attr(`transform`,()=>`translate(${F+18+4}, 0)`);break;default:L+=22+F,P.attr(`transform`,(e,t)=>{let x=22*M.length/2;return`translate(216,`+(t*22-x)+`)`})}let z=j.node()?.getBoundingClientRect().width??0,B=225-z/2,V=225+z/2,H=Math.min(0,B),U=Math.max(L,V)-H;d.attr(`viewBox`,`${H} 0 ${U} ${I}`),p(d,I,U,u.useMaxWidth)},`draw`)},styles:M};export{P as diagram};