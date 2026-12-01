export const COMMANDS = [ ['AVANZAR','Índice ↑'], ['RETROCEDER','Índice ↓'], ['GIRO_DERECHA','Índice →'], ['GIRO_IZQUIERDA','Índice ←'], ['ROTAR_DERECHA','Dos pulgares →'], ['ROTAR_IZQUIERDA','Dos pulgares ←'], ['EXCAVAR','Dos índices ↓'], ['SOLTAR','Dos índices ↑'] ].map(([name,gesture],i)=>({code:i+1,name,gesture}));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
function straight(a,b,c){const u=[a.x-b.x,a.y-b.y,a.z-b.z],v=[c.x-b.x,c.y-b.y,c.z-b.z];return u.reduce((s,x,i)=>s+x*v[i],0)/(Math.hypot(...u)*Math.hypot(...v)||1)<-0.75;}
function pose(raw,aspect){const p=raw.map(q=>({x:(1-q.x)*aspect,y:q.y,z:(q.z??0)*aspect}));const palm=dist(p[0],p[9]);if(!palm)return null;
const extended=(i)=>straight(p[i],p[i+1],p[i+2])&&straight(p[i+1],p[i+2],p[i+3])&&dist(p[i],p[i+3])>palm*.55;
const folded=i=>dist(p[i+3],p[0])<dist(p[i+1],p[0])+palm*.18;
const index=extended(5), others=[9,13,17].every(folded), thumb=straight(p[2],p[3],p[4])&&dist(p[4],p[5])>palm*.55;
function direction(a,b){const x=p[b].x-p[a].x,y=p[b].y-p[a].y;if(Math.hypot(x,y)<palm*.3)return null;const angle=Math.atan2(y,x)*180/Math.PI;return Math.abs(angle)<=30?'right':Math.abs(angle)>=150?'left':Math.abs(angle-90)<=30?'down':Math.abs(angle+90)<=30?'up':null;}
if(others&&index&&!thumb)return {finger:'index',dir:direction(5,8)};
if(others&&folded(5)&&thumb)return {finger:'thumb',dir:direction(2,4)};
return null;}
export function recognize(hands,aspect=1){if(![1,2].includes(hands.length)||hands.some(h=>h.length!==21))return null;const a=pose(hands[0],aspect);if(!a?.dir)return null;if(hands.length===1)return a.finger==='index'?({up:1,down:2,right:3,left:4}[a.dir]??null):null;const b=pose(hands[1],aspect);if(!b||a.finger!==b.finger||a.dir!==b.dir)return null;return a.finger==='thumb'?({right:5,left:6}[a.dir]??null):({down:7,up:8}[a.dir]??null);}
