import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,u as n}from"./Mermaid--Zm5GSAp.js";import{o as r,r as i}from"./chunk-42YUCIBL-COmAfdqa.js";import{E as a,N as ee,P as o,n as s,x as c}from"./chunk-2RP5QIEU-BxPLCv4s.js";import{M as l,Q as u,S as te,T as d,Z as f,b as p,l as ne,m,nt as h,o as g,y as _}from"./chunk-L2MXK2W4-DA4djY0N.js";import{t as v}from"./chunk-VSULCTJ3-DxgS_eiw.js";import{_ as y,i as b,p as x}from"./chunk-DNOZYBWV-BPeXbpLg.js";import{n as S,t as C}from"./chunk-FWNJ5EAJ-Cu9VQKcE.js";import{A as w,D as T,G as E,H as D,I as O,J as k,N as A,Y as j,f as M,h as N,l as P,o as F,q as I,r as L,v as R,w as z,x as B,z as V}from"./chunk-FWUIELN6-Cpi0nPm2.js";var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{C(),I(),E(),D(),V(),O(),A(),w(),T(),z(),B(),R(),N(),M(),P(),F(),L(),j(),t(),x(),v(),l(),c(),r(),H=m.pie,U={sections:new Map,showData:!1,config:H},W=U.sections,G=U.showData,K=structuredClone(H),q={getConfig:i(()=>structuredClone(K),`getConfig`),clear:i(()=>{W=new Map,G=U.showData,g()},`clear`),setDiagramTitle:h,getDiagramTitle:d,setAccTitle:u,getAccTitle:p,setAccDescription:f,getAccDescription:_,addSection:i(({label:e,value:t})=>{if(t<0)throw Error(`"${e}" has invalid value: ${t}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);W.has(e)||(W.set(e,t),a.debug(`added new section: ${e}, with value: ${t}`))},`addSection`),getSections:i(()=>W,`getSections`),setShowData:i(e=>{G=e},`setShowData`),getShowData:i(()=>G,`getShowData`)},J=i((e,t)=>{S(e,t),t.setShowData(e.showData),e.sections.map(t.addSection)},`populateDb`),Y={parse:i(async e=>{let t=await k(`pie`,e);a.debug(t),J(t,q)},`parse`)},X=i(e=>`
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
`,`getStyles`),Z=i(e=>{let t=[...e.values()].reduce((e,t)=>e+t,0),n=[...e.entries()].map(([e,t])=>({label:e,value:t})).filter(e=>e.value/t*100>=1);return o().value(e=>e.value).sort(null)(n)},`createPieArcs`),Q={parser:Y,db:q,renderer:{draw:i((e,t,r,i)=>{a.debug(`rendering pie chart
`+e);let o=i.db,c=te(),l=b(o.getConfig(),c.pie),u=n(t),d=u.append(`g`);d.attr(`transform`,`translate(225,225)`);let{themeVariables:f}=c,[p]=y(f.pieOuterStrokeWidth);p??=2;let m=l.legendPosition,h=l.textPosition,g=l.donutHole>0&&l.donutHole<=.9?l.donutHole:0,_=s().innerRadius(g*185).outerRadius(185),v=s().innerRadius(185*h).outerRadius(185*h),x=d.append(`g`);x.append(`circle`).attr(`cx`,0).attr(`cy`,0).attr(`r`,185+p/2).attr(`class`,`pieOuterCircle`);let S=o.getSections(),C=Z(S),w=[f.pie1,f.pie2,f.pie3,f.pie4,f.pie5,f.pie6,f.pie7,f.pie8,f.pie9,f.pie10,f.pie11,f.pie12],T=0;S.forEach(e=>{T+=e});let E=C.filter(e=>(e.data.value/T*100).toFixed(0)!==`0`),D=ee(w).domain([...S.keys()]);x.selectAll(`mySlices`).data(E).enter().append(`path`).attr(`d`,_).attr(`fill`,e=>D(e.data.label)).attr(`class`,e=>{let t=`pieCircle`;return l.highlightSlice===`hover`?t+=` highlightedOnHover`:l.highlightSlice===e.data.label&&(t+=` highlighted`),t}),x.selectAll(`mySlices`).data(E).enter().append(`text`).text(e=>(e.data.value/T*100).toFixed(0)+`%`).attr(`transform`,e=>`translate(`+v.centroid(e)+`)`).style(`text-anchor`,`middle`).attr(`class`,`slice`);let O=d.append(`text`).text(o.getDiagramTitle()).attr(`x`,0).attr(`y`,-200).attr(`class`,`pieTitleText`),k=[...S.entries()].map(([e,t])=>({label:e,value:t})),A=d.selectAll(`.legend`).data(k).enter().append(`g`).attr(`class`,`legend`);A.append(`rect`).attr(`width`,18).attr(`height`,18).style(`fill`,e=>D(e.label)).style(`stroke`,e=>D(e.label)),A.append(`text`).attr(`x`,22).attr(`y`,14).text(e=>o.getShowData()?`${e.label} [${e.value}]`:e.label);let j=Math.max(...A.selectAll(`text`).nodes().map(e=>e?.getBoundingClientRect().width??0)),M=450,N=490,P=k.length*22;switch(m){case`center`:A.attr(`transform`,(e,t)=>{let n=22*k.length/2,r=-j/2-22,i=t*22-n;return`translate(`+r+`,`+i+`)`});break;case`top`:M+=P,A.attr(`transform`,(e,t)=>`translate(${-j/2-22}, ${t*22-185})`),x.attr(`transform`,()=>`translate(0, ${P+22})`);break;case`bottom`:M+=P,A.attr(`transform`,(e,t)=>{let n=-j/2-22,r=t*22- -207;return`translate(`+n+`,`+r+`)`});break;case`left`:N+=22+j,A.attr(`transform`,(e,t)=>{let n=22*k.length/2;return`translate(-207,`+(t*22-n)+`)`}),x.attr(`transform`,()=>`translate(${j+18+4}, 0)`);break;default:N+=22+j,A.attr(`transform`,(e,t)=>{let n=22*k.length/2;return`translate(216,`+(t*22-n)+`)`})}let F=O.node()?.getBoundingClientRect().width??0,I=225-F/2,L=225+F/2,R=Math.min(0,I),z=Math.max(N,L)-R;u.attr(`viewBox`,`${R} 0 ${z} ${M}`),ne(u,M,z,l.useMaxWidth)},`draw`)},styles:X}})))()}$();export{Q as diagram};