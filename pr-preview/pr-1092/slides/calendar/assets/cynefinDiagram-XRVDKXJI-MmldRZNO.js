import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,u as n}from"./Mermaid-BjMoNoI1.js";import{o as r,r as i}from"./chunk-42YUCIBL-COmAfdqa.js";import{E,x as o}from"./chunk-2RP5QIEU-CkR8A2OG.js";import{M as s,O,Q,T,Z,b,l,m,nt as w,o as g,x,y}from"./chunk-L2MXK2W4-CpRJH9nj.js";import{t as v}from"./chunk-VSULCTJ3-BtyTNc_Z.js";import{i as M,p}from"./chunk-DNOZYBWV-BhMAWW9w.js";import{n as S,t as C}from"./chunk-FWNJ5EAJ-H1X-hG5w.js";import{A,D,G,H,I,J,N,Y,f,h,l as ee,o as te,q as ne,r as re,v as ie,w as ae,x as oe,z as se}from"./chunk-FWUIELN6-BI6ig62J.js";function P(e){let t=e+0x6d2b79f5|0;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296}function F(e){let t=0;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t=(t<<5)-t+r,t|=0}return t}function c(e,t){return typeof e==`number`&&Number.isFinite(e)&&e!==0?e:F(t)}function L(e,t,n,r){let i=e/2,E=r??e*.015,o=t/7,s=[];for(let e=0;e<=7;e++){let t=P(n+e*17)*E*2-E;s.push({x:i+t,y:e*o})}let O=`M${s[0].x},${s[0].y}`;for(let e=0;e<s.length-1;e++){let t=s[e],r=s[e+1],i=(t.y+r.y)/2,o=e%2==0?1:-1,Q=E*1.5*o*P(n+e*31+7),T=t.x+Q,Z=r.x-Q;O+=` C${T},${i} ${Z},${i} ${r.x},${r.y}`}return O}function R(e,t,n,r){let i=t/2,E=r??t*.015,o=e/7,s=[];for(let e=0;e<=7;e++){let t=P(n+e*23)*E*2-E;s.push({x:e*o,y:i+t})}let O=`M${s[0].x},${s[0].y}`;for(let e=0;e<s.length-1;e++){let t=s[e],r=s[e+1],i=(t.x+r.x)/2,o=e%2==0?1:-1,Q=E*1.5*o*P(n+e*37+11),T=t.y+Q,Z=r.y-Q;O+=` C${i},${T} ${i},${Z} ${r.x},${r.y}`}return O}function z(e,t){let n=e/2,r=t*.5,i=e*.03;return[`M${n},${r}`,`C${n+i},${r+(t-r)*.2}`,`${n-i*1.5},${r+(t-r)*.55}`,`${n+i*.5},${r+(t-r)*.75}`,`C${n-i},${r+(t-r)*.85}`,`${n+i*.3},${r+(t-r)*.95}`,`${n},${t}`].join(` `)}function B(e,t,n,r){return[`M${e-n},${t}`,`A${n},${r} 0 1,1 ${e+n},${t}`,`A${n},${r} 0 1,1 ${e-n},${t}`,`Z`].join(` `)}var V,u,U,W,a,K,q,k,j,X,d,_;function $(){return($=e((()=>{C(),ne(),G(),H(),se(),I(),N(),A(),D(),ae(),oe(),ie(),h(),f(),ee(),te(),re(),Y(),t(),p(),v(),s(),o(),r(),V=i(()=>({domains:new Map,transitions:[]}),`createDefaultData`),u=V(),U={getDomains:i(()=>u.domains,`getDomains`),getTransitions:i(()=>u.transitions,`getTransitions`),setDomains:i(e=>{if(e)for(let t of e){let e=t.domain,n=(t.items??[]).map(e=>({label:e.label}));u.domains.set(e,{name:e,items:n})}},`setDomains`),setTransitions:i(e=>{e&&(u.transitions=e.filter(e=>e.from!==e.to||(E.warn(`Cynefin: self-loop transition on domain "${e.from}" is not meaningful and will be skipped.`),!1)).map(e=>({from:e.from,to:e.to,label:e.label||void 0})))},`setTransitions`),getConfig:i(()=>M({...m.cynefin,...x().cynefin}),`getConfig`),clear:i(()=>{g(),u=V()},`clear`),setAccTitle:Q,getAccTitle:b,setDiagramTitle:w,getDiagramTitle:T,getAccDescription:y,setAccDescription:Z},W=i(e=>{S(e,U),U.setDomains(e.domains),U.setTransitions(e.transitions)},`populate`),a={parse:i(async e=>{let t=await J(`cynefin`,e);E.debug(t),W(t)},`parse`)},i(P,`seededRandom`),i(F,`hashString`),i(c,`resolveSeed`),i(L,`generateFoldPath`),i(R,`generateHorizontalBoundary`),i(z,`generateCliffPath`),i(B,`generateConfusionPath`),K={complex:{model:`Probe → Sense → Respond`,practice:`Emergent Practices`},complicated:{model:`Sense → Analyse → Respond`,practice:`Good Practices`},clear:{model:`Sense → Categorise → Respond`,practice:`Best Practices`},chaotic:{model:`Act → Sense → Respond`,practice:`Novel Practices`},confusion:{model:``,practice:`Disorder`}},q=i((e,t)=>{let n=e/2,r=t/2;return{complex:{cx:n/2,cy:r/2,x:0,y:0,w:n,h:r},complicated:{cx:n+n/2,cy:r/2,x:n,y:0,w:n,h:r},chaotic:{cx:n/2,cy:r+r/2,x:0,y:r,w:n,h:r},clear:{cx:n+n/2,cy:r+r/2,x:n,y:r,w:n,h:r},confusion:{cx:n,cy:r,x:n*.7,y:r*.7,w:n*.6,h:r*.6}}},`getDomainLayouts`),k=i(()=>{let e=O(),t=x();return M(e,t.themeVariables).cynefin},`getCynefinDomainColors`),j=3,X={draw:i((e,t,r,i)=>{let o=i.db,s=o.getDomains(),O=o.getTransitions(),Q=o.getDiagramTitle(),T=o.getAccTitle(),Z=o.getAccDescription(),b=o.getConfig(),m=k();E.debug(`Rendering Cynefin diagram`);let w=b.width,g=b.height,x=b.padding,y=b.showDomainDescriptions,v=b.boundaryAmplitude,M=w+x*2,p=g+x*2,S={complex:m.complexBg,complicated:m.complicatedBg,clear:m.clearBg,chaotic:m.chaoticBg,confusion:m.confusionBg},C=n(t);l(C,p,M,b.useMaxWidth??!0),C.attr(`viewBox`,`0 0 ${M} ${p}`),T&&C.append(`title`).text(T),Z&&C.append(`desc`).text(Z);let A=C.append(`g`).attr(`transform`,`translate(${x}, ${x})`),D=q(w,g),G=c(b.seed,t),H=A.append(`g`).attr(`class`,`cynefin-backgrounds`),I=[`complex`,`complicated`,`chaotic`,`clear`];for(let e of I){let t=D[e];H.append(`rect`).attr(`class`,`cynefinDomain`).attr(`x`,t.x).attr(`y`,t.y).attr(`width`,t.w).attr(`height`,t.h).attr(`fill`,S[e]).attr(`fill-opacity`,.4).attr(`stroke`,`none`)}let J=A.append(`g`).attr(`class`,`cynefin-boundaries`);J.append(`path`).attr(`class`,`cynefinBoundary`).attr(`d`,L(w,g,G,v)).attr(`fill`,`none`),J.append(`path`).attr(`class`,`cynefinBoundary`).attr(`d`,R(w,g,G+100,v)).attr(`fill`,`none`),J.append(`path`).attr(`class`,`cynefinCliff`).attr(`d`,z(w,g)).attr(`fill`,`none`);let N=w*.15,Y=g*.15;A.append(`path`).attr(`class`,`cynefinConfusion`).attr(`d`,B(w/2,g/2,N,Y)).attr(`fill`,S.confusion).attr(`fill-opacity`,.5);let f=A.append(`g`).attr(`class`,`cynefin-labels`);for(let e of I){let t=D[e];f.append(`text`).attr(`class`,`cynefinDomainLabel`).attr(`x`,t.cx).attr(`y`,y?t.cy-30:t.cy).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`middle`).text(e.charAt(0).toUpperCase()+e.slice(1))}if(f.append(`text`).attr(`class`,`cynefinDomainLabel`).attr(`x`,w/2).attr(`y`,y?g/2-10:g/2).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`middle`).text(`Confusion`),y){let e=A.append(`g`).attr(`class`,`cynefin-subtitles`);for(let t of I){let n=D[t],r=K[t];e.append(`text`).attr(`class`,`cynefinSubtitle`).attr(`x`,n.cx).attr(`y`,n.cy-10).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`middle`).text(r.model),e.append(`text`).attr(`class`,`cynefinSubtitle`).attr(`x`,n.cx).attr(`y`,n.cy+5).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`middle`).text(r.practice)}e.append(`text`).attr(`class`,`cynefinSubtitle`).attr(`x`,w/2).attr(`y`,g/2+8).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`middle`).text(K.confusion.practice)}let h=A.append(`g`).attr(`class`,`cynefin-items`);for(let e of[`complex`,`complicated`,`chaotic`,`clear`,`confusion`]){let t=s.get(e);if(!t||t.items.length===0)continue;let n=D[e],r=e===`confusion`,i=t.items,E=0;r&&t.items.length>j&&(E=t.items.length-j,i=t.items.slice(0,j));let o;if(r){let e=y?22:14;o=n.cy+e}else o=n.cy+(y?25:15);if([...i].forEach((t,r)=>{let i=o+r*30,E=h.append(`g`),s=E.append(`text`).attr(`class`,`cynefinItemText`).attr(`x`,0).attr(`y`,13).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`central`).text(t.label),O=t.label.length*7,Q=s.node();if(Q&&typeof Q.getBBox==`function`){let e=Q.getBBox();e.width>0&&(O=e.width)}let T=O+20,Z=n.cx-T/2;E.attr(`transform`,`translate(${Z}, ${i})`),E.insert(`rect`,`text`).attr(`class`,`cynefinItem`).attr(`x`,0).attr(`y`,0).attr(`width`,T).attr(`height`,26).attr(`rx`,4).attr(`ry`,4).attr(`fill`,S[e]).attr(`fill-opacity`,.95),s.attr(`x`,T/2).attr(`y`,13)}),E>0){let t=o+i.length*30,r=`+${E} more`,s=h.append(`g`),O=s.append(`text`).attr(`class`,`cynefinItemText`).attr(`x`,0).attr(`y`,13).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`central`).text(r),Q=r.length*7,T=O.node();if(T&&typeof T.getBBox==`function`){let e=T.getBBox();e.width>0&&(Q=e.width)}let Z=Q+20,b=n.cx-Z/2;s.attr(`transform`,`translate(${b}, ${t})`),s.insert(`rect`,`text`).attr(`class`,`cynefinItemOverflow`).attr(`x`,0).attr(`y`,0).attr(`width`,Z).attr(`height`,26).attr(`rx`,4).attr(`ry`,4).attr(`fill`,S[e]).attr(`fill-opacity`,.6),O.attr(`x`,Z/2).attr(`y`,13)}}if(O.length>0){let e=C.select(`defs`).empty()?C.append(`defs`):C.select(`defs`),n=`cynefin-arrow-${t}`;e.append(`marker`).attr(`id`,n).attr(`viewBox`,`0 0 10 10`).attr(`refX`,9).attr(`refY`,5).attr(`markerWidth`,6).attr(`markerHeight`,6).attr(`orient`,`auto-start-reverse`).append(`path`).attr(`d`,`M 0 0 L 10 5 L 0 10 z`).attr(`class`,`cynefinArrowHead`);let r=A.append(`g`).attr(`class`,`cynefin-arrows`);O.forEach(e=>{let t=D[e.from],i=D[e.to];if(!t||!i)return;if(e.from===e.to){E.warn(`Cynefin renderer: skipping self-loop on domain "${e.from}"`);return}let o=t.cx,s=t.cy,O=i.cx,Q=i.cy,T=(o+O)/2,Z=(s+Q)/2,b=O-o,l=Q-s,m=Math.sqrt(b*b+l*l),w=m*.15,g=-l/m,x=b/m,y=T+g*w,v=Z+x*w;r.append(`path`).attr(`class`,`cynefinArrowLine`).attr(`d`,`M${o},${s} Q${y},${v} ${O},${Q}`).attr(`fill`,`none`).attr(`marker-end`,`url(#${n})`),e.label&&r.append(`text`).attr(`class`,`cynefinArrowLabel`).attr(`x`,y).attr(`y`,v-6).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`auto`).text(e.label)})}Q&&A.append(`text`).attr(`class`,`cynefinTitle`).attr(`x`,w/2).attr(`y`,-x/2).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`middle`).text(Q)},`draw`)},d=i(()=>{let e=O(),t=x();return M(e,t.themeVariables).cynefin},`getCynefinTheme`),_={parser:a,db:U,renderer:X,styles:i(()=>{let e=d();return`
	.cynefinDomain {
		stroke: none;
	}
	.cynefinDomainLabel {
		font-size: ${e.domainFontSize}px;
		font-weight: bold;
		fill: ${e.labelColor};
	}
	.cynefinSubtitle {
		font-size: ${e.itemFontSize-1}px;
		fill: ${e.textColor};
		font-style: italic;
	}
	.cynefinItem {
		fill-opacity: 0.95;
		stroke: ${e.boundaryColor};
		stroke-width: 1;
	}
	.cynefinItemText {
		font-size: ${e.itemFontSize}px;
		fill: ${e.textColor};
	}
	.cynefinItemOverflow {
		fill-opacity: 0.6;
		stroke: ${e.boundaryColor};
		stroke-width: 1;
		stroke-dasharray: 3 2;
	}
	.cynefinBoundary {
		stroke: ${e.boundaryColor};
		stroke-width: ${e.boundaryWidth};
		stroke-dasharray: 6 3;
	}
	.cynefinCliff {
		stroke: ${e.cliffColor};
		stroke-width: ${e.cliffWidth};
	}
	.cynefinConfusion {
		stroke: ${e.boundaryColor};
		stroke-width: 1.5;
		stroke-dasharray: 4 2;
	}
	.cynefinArrowLine {
		stroke: ${e.arrowColor};
		stroke-width: ${e.arrowWidth};
		fill: none;
	}
	.cynefinArrowHead {
		fill: ${e.arrowColor};
		stroke: none;
	}
	.cynefinArrowLabel {
		font-size: ${e.itemFontSize-1}px;
		fill: ${e.textColor};
	}
	.cynefinTitle {
		font-size: ${e.domainFontSize+2}px;
		font-weight: bold;
		fill: ${e.labelColor};
	}
	`},`styles`)}})))()}$();export{_ as diagram};