import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,u as n}from"./Mermaid-BjMoNoI1.js";import{o as r,r as i}from"./chunk-42YUCIBL-COmAfdqa.js";import{E as a,x}from"./chunk-2RP5QIEU-CkR8A2OG.js";import{M,O,Q,T,Z,b,l,m,nt as h,o,x as _,y}from"./chunk-L2MXK2W4-CpRJH9nj.js";import{t as ee}from"./chunk-VSULCTJ3-BtyTNc_Z.js";import{i as v,p as te}from"./chunk-DNOZYBWV-BhMAWW9w.js";import{n as f,t as ne}from"./chunk-FWNJ5EAJ-H1X-hG5w.js";import{A as re,D as ie,G,H,I,J,N,Y as ae,f as oe,h as se,l as ce,o as le,q as ue,r as de,v as et,w as tt,x as nt,z as rt}from"./chunk-FWUIELN6-BI6ig62J.js";function E(e,t,n,r,i,a,x){let M=t.length,O=Math.min(x.width,x.height)/2;n.forEach((t,n)=>{if(t.entries.length!==M)return;let Q=t.entries.map((e,t)=>{let n=2*Math.PI*t/M-Math.PI/2,a=D(e,r,i,O);return{x:a*Math.cos(n),y:a*Math.sin(n)}});a===`circle`?e.append(`path`).attr(`d`,c(Q,x.curveTension)).attr(`class`,`radarCurve-${n}`):a===`polygon`&&e.append(`polygon`).attr(`points`,Q.map(e=>`${e.x},${e.y}`).join(` `)).attr(`class`,`radarCurve-${n}`)})}function D(e,t,n,r){return r*(Math.min(Math.max(e,t),n)-t)/(n-t)}function c(e,t){let n=e.length,r=`M${e[0].x},${e[0].y}`;for(let i=0;i<n;i++){let a=e[(i-1+n)%n],x=e[i],M=e[(i+1)%n],O=e[(i+2)%n],Q={x:x.x+(M.x-a.x)*t,y:x.y+(M.y-a.y)*t},T={x:M.x-(O.x-x.x)*t,y:M.y-(O.y-x.y)*t};r+=` C${Q.x},${Q.y} ${T.x},${T.y} ${M.x},${M.y}`}return`${r} Z`}function k(e,t,n,r){if(!n)return;let i=(r.width/2+r.marginRight)*3/4,a=-(r.height/2+r.marginTop)*3/4;t.forEach((t,n)=>{let r=e.append(`g`).attr(`transform`,`translate(${i}, ${a+n*20})`);r.append(`rect`).attr(`width`,12).attr(`height`,12).attr(`class`,`radarLegendBox-${n}`),r.append(`text`).attr(`x`,16).attr(`y`,0).attr(`class`,`radarLegendText`).text(t.label)})}var A,j,s,u,P,F,C,L,R,z,B,V,S,U,W,g,K,q,w,Y,X,d,p;function $(){return($=e((()=>{ne(),ue(),G(),H(),rt(),I(),N(),re(),ie(),tt(),nt(),et(),se(),oe(),ce(),le(),de(),ae(),t(),te(),ee(),M(),x(),r(),A={showLegend:!0,ticks:5,max:null,min:0,graticule:`circle`},j=32,s={axes:[],curves:[],options:A},u=structuredClone(s),P=m.radar,F=i(()=>v({...P,..._().radar}),`getConfig`),C=i(()=>u.axes,`getAxes`),L=i(()=>u.curves,`getCurves`),R=i(()=>u.options,`getOptions`),z=i(e=>{u.axes=e.map(e=>({name:e.name,label:e.label??e.name}))},`setAxes`),B=i(e=>{u.curves=e.map(e=>({name:e.name,label:e.label??e.name,entries:V(e.entries)}))},`setCurves`),V=i(e=>{if(e[0].axis==null)return e.map(e=>e.value);let t=C();if(t.length===0)throw Error(`Axes must be populated before curves for reference entries`);return t.map(t=>{let n=e.find(e=>e.axis?.$refText===t.name);if(n===void 0)throw Error(`Missing entry for axis `+t.label);return n.value})},`computeCurveEntries`),S={getAxes:C,getCurves:L,getOptions:R,setAxes:z,setCurves:B,setOptions:i(e=>{let t=e.reduce((e,t)=>(e[t.name]=t,e),{});u.options={showLegend:t.showLegend?.value??A.showLegend,ticks:t.ticks?.value??A.ticks,max:t.max?.value??A.max,min:t.min?.value??A.min,graticule:t.graticule?.value??A.graticule},u.options.ticks>j&&(a.warn(`Radar diagram ticks (${u.options.ticks}) exceeds maximum allowed (${j}). Using ${j} instead.`),u.options.ticks=j)},`setOptions`),getConfig:F,clear:i(()=>{o(),u=structuredClone(s)},`clear`),setAccTitle:Q,getAccTitle:b,setDiagramTitle:h,getDiagramTitle:T,getAccDescription:y,setAccDescription:Z},U=i(e=>{f(e,S);let{axes:t,curves:n,options:r}=e;S.setAxes(t),S.setCurves(n),S.setOptions(r)},`populate`),W={parse:i(async e=>{let t=await J(`radar`,e);a.debug(t),U(t)},`parse`)},g=i((e,t,r,i)=>{let a=i.db,x=a.getAxes(),M=a.getCurves(),O=a.getOptions(),Q=a.getConfig(),T=a.getDiagramTitle(),Z=K(n(t),Q),b=O.max??Math.max(...M.map(e=>Math.max(...e.entries))),l=O.min,m=Math.min(Q.width,Q.height)/2;q(Z,x,m,O.ticks,O.graticule),w(Z,x,m,Q),E(Z,x,M,l,b,O.graticule,Q),k(Z,M,O.showLegend,Q),Z.append(`text`).attr(`class`,`radarTitle`).text(T).attr(`x`,0).attr(`y`,-Q.height/2-Q.marginTop)},`draw`),K=i((e,t)=>{let n=t.width+t.marginLeft+t.marginRight,r=t.height+t.marginTop+t.marginBottom,i={x:t.marginLeft+t.width/2,y:t.marginTop+t.height/2};return l(e,r,n,t.useMaxWidth??!0),e.attr(`viewBox`,`0 0 ${n} ${r}`).attr(`overflow`,`visible`),e.append(`g`).attr(`transform`,`translate(${i.x}, ${i.y})`)},`drawFrame`),q=i((e,t,n,r,i)=>{if(i===`circle`)for(let t=0;t<r;t++){let i=n*(t+1)/r;e.append(`circle`).attr(`r`,i).attr(`class`,`radarGraticule`)}else if(i===`polygon`){let i=t.length;for(let a=0;a<r;a++){let x=n*(a+1)/r,M=t.map((e,t)=>{let n=2*t*Math.PI/i-Math.PI/2;return`${x*Math.cos(n)},${x*Math.sin(n)}`}).join(` `);e.append(`polygon`).attr(`points`,M).attr(`class`,`radarGraticule`)}}},`drawGraticule`),w=i((e,t,n,r)=>{let i=t.length;for(let a=0;a<i;a++){let x=t[a].label,M=2*a*Math.PI/i-Math.PI/2,O=Math.cos(M),Q=Math.sin(M);e.append(`line`).attr(`x1`,0).attr(`y1`,0).attr(`x2`,n*r.axisScaleFactor*O).attr(`y2`,n*r.axisScaleFactor*Q).attr(`class`,`radarAxisLine`);let T=O>.01?`start`:O<-.01?`end`:`middle`,Z=Q>.01?`hanging`:Q<-.01?`auto`:`central`;e.append(`text`).text(x).attr(`x`,n*r.axisLabelFactor*O+4*O).attr(`y`,n*r.axisLabelFactor*Q+4*Q).attr(`text-anchor`,T).attr(`dominant-baseline`,Z).attr(`class`,`radarAxisLabel`)}},`drawAxes`),i(E,`drawCurves`),i(D,`relativeRadius`),i(c,`closedRoundCurve`),i(k,`drawLegend`),Y={draw:g},X=i((e,t)=>{let n=``;for(let r=0;r<e.THEME_COLOR_LIMIT;r++){let i=e[`cScale${r}`];n+=`
		.radarCurve-${r} {
			color: ${i};
			fill: ${i};
			fill-opacity: ${t.curveOpacity};
			stroke: ${i};
			stroke-width: ${t.curveStrokeWidth};
		}
		.radarLegendBox-${r} {
			fill: ${i};
			fill-opacity: ${t.curveOpacity};
			stroke: ${i};
		}
		`}return n},`genIndexStyles`),d=i(e=>{let t=O(),n=_(),r=v(t,n.themeVariables);return{themeVariables:r,radarOptions:v(r.radar,e)}},`buildRadarStyleOptions`),p={parser:W,db:S,renderer:Y,styles:i(({radar:e}={})=>{let{themeVariables:t,radarOptions:n}=d(e);return`
	.radarTitle {
		font-size: ${t.fontSize};
		color: ${t.titleColor};
		dominant-baseline: hanging;
		text-anchor: middle;
	}
	.radarAxisLine {
		stroke: ${n.axisColor};
		stroke-width: ${n.axisStrokeWidth};
	}
	.radarAxisLabel {
		font-size: ${n.axisLabelFontSize}px;
		color: ${n.axisColor};
	}
	.radarGraticule {
		fill: ${n.graticuleColor};
		fill-opacity: ${n.graticuleOpacity};
		stroke: ${n.graticuleColor};
		stroke-width: ${n.graticuleStrokeWidth};
	}
	.radarLegendText {
		text-anchor: start;
		font-size: ${n.legendFontSize}px;
		dominant-baseline: hanging;
	}
	${X(t,n)}
	`},`styles`)}})))()}$();export{p as diagram};