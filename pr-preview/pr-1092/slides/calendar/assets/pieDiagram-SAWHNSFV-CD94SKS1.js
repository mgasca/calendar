import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,u}from"./Mermaid-BjMoNoI1.js";import{o,r}from"./chunk-42YUCIBL-COmAfdqa.js";import{E,N as ee,P,n,x}from"./chunk-2RP5QIEU-CkR8A2OG.js";import{M,Q,S as te,T,Z,b,l as ne,m,nt as V,o as g,y}from"./chunk-L2MXK2W4-CpRJH9nj.js";import{t as R}from"./chunk-VSULCTJ3-BtyTNc_Z.js";import{_,i,p}from"./chunk-DNOZYBWV-BhMAWW9w.js";import{n as S,t as C}from"./chunk-FWNJ5EAJ-H1X-hG5w.js";import{A,D,G,H,I,J,N,Y,f,h,l,o as F,q,r as L,v,w,x as B,z}from"./chunk-FWUIELN6-BI6ig62J.js";var d,U,W,a,K,O,k,j,X,c,s;function $(){return($=e((()=>{C(),q(),G(),H(),z(),I(),N(),A(),D(),w(),B(),v(),h(),f(),l(),F(),L(),Y(),t(),p(),R(),M(),x(),o(),d=m.pie,U={sections:new Map,showData:!1,config:d},W=U.sections,a=U.showData,K=structuredClone(d),O={getConfig:r(()=>structuredClone(K),`getConfig`),clear:r(()=>{W=new Map,a=U.showData,g()},`clear`),setDiagramTitle:V,getDiagramTitle:T,setAccTitle:Q,getAccTitle:b,setAccDescription:Z,getAccDescription:y,addSection:r(({label:e,value:t})=>{if(t<0)throw Error(`"${e}" has invalid value: ${t}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);W.has(e)||(W.set(e,t),E.debug(`added new section: ${e}, with value: ${t}`))},`addSection`),getSections:r(()=>W,`getSections`),setShowData:r(e=>{a=e},`setShowData`),getShowData:r(()=>a,`getShowData`)},k=r((e,t)=>{S(e,t),t.setShowData(e.showData),e.sections.map(t.addSection)},`populateDb`),j={parse:r(async e=>{let t=await J(`pie`,e);E.debug(t),k(t,O)},`parse`)},X=r(e=>`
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
`,`getStyles`),c=r(e=>{let t=[...e.values()].reduce((e,t)=>e+t,0),u=[...e.entries()].map(([e,t])=>({label:e,value:t})).filter(e=>e.value/t*100>=1);return P().value(e=>e.value).sort(null)(u)},`createPieArcs`),s={parser:j,db:O,renderer:{draw:r((e,t,o,r)=>{E.debug(`rendering pie chart
`+e);let P=r.db,x=te(),M=i(P.getConfig(),x.pie),Q=u(t),T=Q.append(`g`);T.attr(`transform`,`translate(225,225)`);let{themeVariables:Z}=x,[b]=_(Z.pieOuterStrokeWidth);b??=2;let m=M.legendPosition,V=M.textPosition,g=M.donutHole>0&&M.donutHole<=.9?M.donutHole:0,y=n().innerRadius(g*185).outerRadius(185),R=n().innerRadius(185*V).outerRadius(185*V),p=T.append(`g`);p.append(`circle`).attr(`cx`,0).attr(`cy`,0).attr(`r`,185+b/2).attr(`class`,`pieOuterCircle`);let S=P.getSections(),C=c(S),A=[Z.pie1,Z.pie2,Z.pie3,Z.pie4,Z.pie5,Z.pie6,Z.pie7,Z.pie8,Z.pie9,Z.pie10,Z.pie11,Z.pie12],D=0;S.forEach(e=>{D+=e});let G=C.filter(e=>(e.data.value/D*100).toFixed(0)!==`0`),H=ee(A).domain([...S.keys()]);p.selectAll(`mySlices`).data(G).enter().append(`path`).attr(`d`,y).attr(`fill`,e=>H(e.data.label)).attr(`class`,e=>{let t=`pieCircle`;return M.highlightSlice===`hover`?t+=` highlightedOnHover`:M.highlightSlice===e.data.label&&(t+=` highlighted`),t}),p.selectAll(`mySlices`).data(G).enter().append(`text`).text(e=>(e.data.value/D*100).toFixed(0)+`%`).attr(`transform`,e=>`translate(`+R.centroid(e)+`)`).style(`text-anchor`,`middle`).attr(`class`,`slice`);let I=T.append(`text`).text(P.getDiagramTitle()).attr(`x`,0).attr(`y`,-200).attr(`class`,`pieTitleText`),J=[...S.entries()].map(([e,t])=>({label:e,value:t})),N=T.selectAll(`.legend`).data(J).enter().append(`g`).attr(`class`,`legend`);N.append(`rect`).attr(`width`,18).attr(`height`,18).style(`fill`,e=>H(e.label)).style(`stroke`,e=>H(e.label)),N.append(`text`).attr(`x`,22).attr(`y`,14).text(e=>P.getShowData()?`${e.label} [${e.value}]`:e.label);let Y=Math.max(...N.selectAll(`text`).nodes().map(e=>e?.getBoundingClientRect().width??0)),f=450,h=490,l=J.length*22;switch(m){case`center`:N.attr(`transform`,(e,t)=>{let u=22*J.length/2,o=-Y/2-22,r=t*22-u;return`translate(`+o+`,`+r+`)`});break;case`top`:f+=l,N.attr(`transform`,(e,t)=>`translate(${-Y/2-22}, ${t*22-185})`),p.attr(`transform`,()=>`translate(0, ${l+22})`);break;case`bottom`:f+=l,N.attr(`transform`,(e,t)=>{let u=-Y/2-22,o=t*22- -207;return`translate(`+u+`,`+o+`)`});break;case`left`:h+=22+Y,N.attr(`transform`,(e,t)=>{let u=22*J.length/2;return`translate(-207,`+(t*22-u)+`)`}),p.attr(`transform`,()=>`translate(${Y+18+4}, 0)`);break;default:h+=22+Y,N.attr(`transform`,(e,t)=>{let u=22*J.length/2;return`translate(216,`+(t*22-u)+`)`})}let F=I.node()?.getBoundingClientRect().width??0,q=225-F/2,L=225+F/2,v=Math.min(0,q),w=Math.max(h,L)-v;Q.attr(`viewBox`,`${v} 0 ${w} ${f}`),ne(Q,f,w,M.useMaxWidth)},`draw`)},styles:X}})))()}$();export{s as diagram};