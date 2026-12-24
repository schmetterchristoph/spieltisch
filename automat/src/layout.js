// Maße der Frontscheibe: x von -5 bis 5, y von 0 (unten) bis 12 (oben). Alles in denselben Einheiten wie das 3D-Modell.
import{LAD,PCT_MONEY,PCT_SS,TABLEAU,ssStart}from'./game.js';
export const FW=10,FH=12,R=1.5,HUB=.4;
export const DISC=[{x:-1.8,y:7.38},{x:0,y:6.4},{x:1.8,y:7.38}];
export const WIN={LT:[-1.8,8.58],LB:[-1.8,6.56],M:[0,7.6],RT:[1.8,8.58],RB:[1.8,6.56]};
export const WW=1.26,WH=.94,CW=1.3,CH=.8;
const Y0=.6,DY=.862;
export const CELLS=[];
for(const side of['L','R']){const x=side==='L'?-4.14:4.14,o=side==='L'?0:DY*.35;CELLS.push({id:side+'z',x,y:Y0+o,side,zero:true});
 LAD[side].forEach((f,i)=>{const k=ssStart(side);CELLS.push({id:side+i,x,y:Y0+o+(i+1)*DY,side,f,money:PCT_MONEY[i],ser:i>=k?PCT_SS[i-k]:0})})}
const TX=0,TY=1.95;const TP=[[0,.9],[-.94,.45],[.94,.45],[-1.88,0],[1.88,0],[-.94,-.45],[.94,-.45],[0,-.9]];
TABLEAU.forEach(([s,p],i)=>CELLS.push({id:'T'+i,x:TX+TP[i][0],y:TY+TP[i][1],f:{s},pct:p,tab:true}));
export const BLACK=[{id:'B1',x:-3.05,y:9.62,k:['S','S','S','T','-']},{id:'B0',x:-2.02,y:10.0,k:['S','S','S','-','T']},{id:'B2',x:2.02,y:10.0,k:['S','S','S','-','-']},{id:'B3',x:3.05,y:9.62,k:'13'},{id:'TM',x:TX,y:TY,k:['S','S','S','T','T']}];
export const COINS=[{p:500,x:2.72,y:10.62},{p:200,x:2.72,y:10.98},{p:100,x:2.72,y:11.34},{p:10,x:2.72,y:11.7}];
export const BTN=[{k:'risk',id:0,x:-4.05,c:'y',t:['Risiko','1:1']},{k:'start',id:1,x:-1.75,c:'r',t:['Start']},{k:'mid',id:2,x:.1,c:'r',t:['Stop']},{k:'right',id:3,x:1.95,c:'r',t:['Stop']},{k:'risk',id:4,x:4.05,c:'y',t:['Risiko','1:1']}];
export const BY=-1.0;
