import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,u as n}from"./Mermaid--Zm5GSAp.js";import{o as r,r as i}from"./chunk-42YUCIBL-COmAfdqa.js";import{E as a,x as o}from"./chunk-2RP5QIEU-BxPLCv4s.js";import{M as s,O as c,Q as l,T as u,Z as d,b as f,l as p,m,nt as h,o as g,x as _,y as v}from"./chunk-L2MXK2W4-DA4djY0N.js";import{t as ee}from"./chunk-VSULCTJ3-DxgS_eiw.js";import{i as y,p as te}from"./chunk-DNOZYBWV-BPeXbpLg.js";import{n as b,t as ne}from"./chunk-FWNJ5EAJ-Cu9VQKcE.js";import{A as re,D as ie,G as x,H as S,I as C,J as w,N as T,Y as ae,f as oe,h as se,l as ce,o as le,q as ue,r as de,v as et,w as tt,x as nt,z as rt}from"./chunk-FWUIELN6-Cpi0nPm2.js";function E(e,t,n,r,i,a,o){let s=t.length,c=Math.min(o.width,o.height)/2;n.forEach((t,n)=>{if(t.entries.length!==s)return;let l=t.entries.map((e,t)=>{let n=2*Math.PI*t/s-Math.PI/2,a=D(e,r,i,c);return{x:a*Math.cos(n),y:a*Math.sin(n)}});a===`circle`?e.append(`path`).attr(`d`,O(l,o.curveTension)).attr(`class`,`radarCurve-${n}`):a===`polygon`&&e.append(`polygon`).attr(`points`,l.map(e=>`${e.x},${e.y}`).join(` `)).attr(`class`,`radarCurve-${n}`)})}function D(e,t,n,r){return r*(Math.min(Math.max(e,t),n)-t)/(n-t)}function O(e,t){let n=e.length,r=`M${e[0].x},${e[0].y}`;for(let i=0;i<n;i++){let a=e[(i-1+n)%n],o=e[i],s=e[(i+1)%n],c=e[(i+2)%n],l={x:o.x+(s.x-a.x)*t,y:o.y+(s.y-a.y)*t},u={x:s.x-(c.x-o.x)*t,y:s.y-(c.y-o.y)*t};r+=` C${l.x},${l.y} ${u.x},${u.y} ${s.x},${s.y}`}return`${r} Z`}function k(e,t,n,r){if(!n)return;let i=(r.width/2+r.marginRight)*3/4,a=-(r.height/2+r.marginTop)*3/4;t.forEach((t,n)=>{let r=e.append(`g`).attr(`transform`,`translate(${i}, ${a+n*20})`);r.append(`rect`).attr(`width`,12).attr(`height`,12).attr(`class`,`radarLegendBox-${n}`),r.append(`text`).attr(`x`,16).attr(`y`,0).attr(`class`,`radarLegendText`).text(t.label)})}var A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ne(),ue(),x(),S(),rt(),C(),T(),re(),ie(),tt(),nt(),et(),se(),oe(),ce(),le(),de(),ae(),t(),te(),ee(),s(),o(),r(),A={showLegend:!0,ticks:5,max:null,min:0,graticule:`circle`},j=32,M={axes:[],curves:[],options:A},N=structuredClone(M),P=m.radar,F=i(()=>y({...P,..._().radar}),`getConfig`),I=i(()=>N.axes,`getAxes`),L=i(()=>N.curves,`getCurves`),R=i(()=>N.options,`getOptions`),z=i(e=>{N.axes=e.map(e=>({name:e.name,label:e.label??e.name}))},`setAxes`),B=i(e=>{N.curves=e.map(e=>({name:e.name,label:e.label??e.name,entries:V(e.entries)}))},`setCurves`),V=i(e=>{if(e[0].axis==null)return e.map(e=>e.value);let t=I();if(t.length===0)throw Error(`Axes must be populated before curves for reference entries`);return t.map(t=>{let n=e.find(e=>e.axis?.$refText===t.name);if(n===void 0)throw Error(`Missing entry for axis `+t.label);return n.value})},`computeCurveEntries`),H={getAxes:I,getCurves:L,getOptions:R,setAxes:z,setCurves:B,setOptions:i(e=>{let t=e.reduce((e,t)=>(e[t.name]=t,e),{});N.options={showLegend:t.showLegend?.value??A.showLegend,ticks:t.ticks?.value??A.ticks,max:t.max?.value??A.max,min:t.min?.value??A.min,graticule:t.graticule?.value??A.graticule},N.options.ticks>j&&(a.warn(`Radar diagram ticks (${N.options.ticks}) exceeds maximum allowed (${j}). Using ${j} instead.`),N.options.ticks=j)},`setOptions`),getConfig:F,clear:i(()=>{g(),N=structuredClone(M)},`clear`),setAccTitle:l,getAccTitle:f,setDiagramTitle:h,getDiagramTitle:u,getAccDescription:v,setAccDescription:d},U=i(e=>{b(e,H);let{axes:t,curves:n,options:r}=e;H.setAxes(t),H.setCurves(n),H.setOptions(r)},`populate`),W={parse:i(async e=>{let t=await w(`radar`,e);a.debug(t),U(t)},`parse`)},G=i((e,t,r,i)=>{let a=i.db,o=a.getAxes(),s=a.getCurves(),c=a.getOptions(),l=a.getConfig(),u=a.getDiagramTitle(),d=K(n(t),l),f=c.max??Math.max(...s.map(e=>Math.max(...e.entries))),p=c.min,m=Math.min(l.width,l.height)/2;q(d,o,m,c.ticks,c.graticule),J(d,o,m,l),E(d,o,s,p,f,c.graticule,l),k(d,s,c.showLegend,l),d.append(`text`).attr(`class`,`radarTitle`).text(u).attr(`x`,0).attr(`y`,-l.height/2-l.marginTop)},`draw`),K=i((e,t)=>{let n=t.width+t.marginLeft+t.marginRight,r=t.height+t.marginTop+t.marginBottom,i={x:t.marginLeft+t.width/2,y:t.marginTop+t.height/2};return p(e,r,n,t.useMaxWidth??!0),e.attr(`viewBox`,`0 0 ${n} ${r}`).attr(`overflow`,`visible`),e.append(`g`).attr(`transform`,`translate(${i.x}, ${i.y})`)},`drawFrame`),q=i((e,t,n,r,i)=>{if(i===`circle`)for(let t=0;t<r;t++){let i=n*(t+1)/r;e.append(`circle`).attr(`r`,i).attr(`class`,`radarGraticule`)}else if(i===`polygon`){let i=t.length;for(let a=0;a<r;a++){let o=n*(a+1)/r,s=t.map((e,t)=>{let n=2*t*Math.PI/i-Math.PI/2;return`${o*Math.cos(n)},${o*Math.sin(n)}`}).join(` `);e.append(`polygon`).attr(`points`,s).attr(`class`,`radarGraticule`)}}},`drawGraticule`),J=i((e,t,n,r)=>{let i=t.length;for(let a=0;a<i;a++){let o=t[a].label,s=2*a*Math.PI/i-Math.PI/2,c=Math.cos(s),l=Math.sin(s);e.append(`line`).attr(`x1`,0).attr(`y1`,0).attr(`x2`,n*r.axisScaleFactor*c).attr(`y2`,n*r.axisScaleFactor*l).attr(`class`,`radarAxisLine`);let u=c>.01?`start`:c<-.01?`end`:`middle`,d=l>.01?`hanging`:l<-.01?`auto`:`central`;e.append(`text`).text(o).attr(`x`,n*r.axisLabelFactor*c+4*c).attr(`y`,n*r.axisLabelFactor*l+4*l).attr(`text-anchor`,u).attr(`dominant-baseline`,d).attr(`class`,`radarAxisLabel`)}},`drawAxes`),i(E,`drawCurves`),i(D,`relativeRadius`),i(O,`closedRoundCurve`),i(k,`drawLegend`),Y={draw:G},X=i((e,t)=>{let n=``;for(let r=0;r<e.THEME_COLOR_LIMIT;r++){let i=e[`cScale${r}`];n+=`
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
		`}return n},`genIndexStyles`),Z=i(e=>{let t=c(),n=_(),r=y(t,n.themeVariables);return{themeVariables:r,radarOptions:y(r.radar,e)}},`buildRadarStyleOptions`),Q={parser:W,db:H,renderer:Y,styles:i(({radar:e}={})=>{let{themeVariables:t,radarOptions:n}=Z(e);return`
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
	`},`styles`)}})))()}$();export{Q as diagram};