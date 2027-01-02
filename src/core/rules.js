// Règles des échecs. Cases 0x88 : ligne 0 = 8e rangée. Blancs positifs, Noirs négatifs.
// 1 pion, 2 cavalier, 3 fou, 4 tour, 5 dame, 6 roi.
const V=[0,100,320,330,500,900,0],EN=' PNBRQK',FR=['','','C','F','T','D','R'];
const JN=[-33,-31,-18,-14,14,18,31,33],JB=[-17,-15,15,17],JR=[-16,-1,1,16],JK=[...JB,...JR];
const START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const nm=q=>'abcdefgh'[q&7]+(8-(q>>4)),sq=n=>(8-n[1])*16+n.charCodeAt(0)-97;
function fen(f){const[p,t,c='-',e='-',h,n]=f.split(' '),b=new Int8Array(128);const F=/[A-Ha-h]/.test(c)&&c!=='-'?[...c]:null;p.split('/').forEach((r,y)=>{let x=0;for(const k of r){if(k>0)x+=+k;else{const a=EN.indexOf(k.toUpperCase());b[y*16+x++]=k<'a'?a:-a}}});
 if(F){const r=[-1,-1];let m=0;for(const k of F){const w=k<'a',x=k.toLowerCase().charCodeAt(0)-97,g=b.indexOf(w?6:-6)&7,i=x>g?0:1;r[i]=x;m|=(i?2:1)<<(w?0:2)}return{b,t:t==='b'?-1:1,c:m,e:e==='-'?-1:sq(e),h:+h||0,n:+n||1,r}}
 return{b,t:t==='b'?-1:1,c:(c.includes('K')?1:0)|(c.includes('Q')?2:0)|(c.includes('k')?4:0)|(c.includes('q')?8:0),e:e==='-'?-1:sq(e),h:+h||0,n:+n||1}}
function att(b,q,c){const p=c*16;
 for(const d of[p-1,p+1])if(!((q+d)&136)&&b[q+d]===c)return true;
 for(const d of JN)if(!((q+d)&136)&&b[q+d]===2*c)return true;
 for(const d of JK)if(!((q+d)&136)&&b[q+d]===6*c)return true;
 for(const[J,w]of[[JB,3],[JR,4]])for(const d of J)for(let x=q+d;!(x&136);x+=d){const k=b[x];if(k){if(k===w*c||k===5*c)return true;break}}
 return false}
const check=(s,c=s.t)=>att(s.b,s.b.indexOf(6*c),-c);
function gen(s,cap){const o=[],{b,t}=s;for(let i=0;i<120;i++){if(i&136){i+=7;continue}const p=b[i]*t;if(p<=0)continue;
 if(p===1){const d=-16*t,add=(to,x)=>{const r=to>>4;if(r===0||r===7)for(const k of cap?[5]:[5,4,3,2])o.push({f:i,t:to,p:k,x});else if(!cap||x)o.push({f:i,t:to,x})};
  if(!b[i+d]){add(i+d,0);if(!cap&&(i>>4)===(t>0?6:1)&&!b[i+2*d])o.push({f:i,t:i+2*d,x:0})}
  for(const e of[d-1,d+1]){const q=i+e;if(q&136)continue;if(b[q]*t<0)add(q,Math.abs(b[q]));else if(q===s.e)add(q,1)}}
 else{const J=p===2?JN:p===3?JB:p===4?JR:JK;for(const d of J)for(let q=i+d;!(q&136);q+=d){const k=b[q]*t;if(k>0)break;if(!cap||k<0)o.push({f:i,t:q,x:-k});if(k<0||p===2||p===6)break}
  if(p===6&&!cap&&s.r){const w=t>0?112:0,c=t>0?s.c:s.c>>2;if(c&3&&!att(b,i,-t))for(const z of[0,1]){if(!(c&(z?2:1)))continue;const k=w+s.r[z],K=w+(z?2:6),T=w+(z?3:5);let ok=b[k]===4*t;
    for(let q=Math.min(i,K,k,T);ok&&q<=Math.max(i,K,k,T);q++)if(b[q]&&q!==i&&q!==k)ok=false;for(let q=Math.min(i,K);ok&&q<=Math.max(i,K);q++)if(att(b,q,-t))ok=false;if(ok)o.push({f:i,t:k,x:0,o:z?2:1})}}
  else if(p===6&&!cap){const h=t>0?116:4,r=t>0?s.c:s.c>>2;if(i===h&&r&3&&!att(b,h,-t)){
   if(r&1&&!b[h+1]&&!b[h+2]&&!att(b,h+1,-t))o.push({f:h,t:h+2,x:0});
   if(r&2&&!b[h-1]&&!b[h-2]&&!b[h-3]&&!att(b,h-1,-t))o.push({f:h,t:h-2,x:0})}}}}
 return o}
const RT={112:2,119:1,116:3,0:8,7:4,4:12};
function make(s,m){const b=s.b.slice(),t=s.t,p=b[m.f],a=p*t;
 if(s.r){if(m.o){const w=t>0?112:0;b[m.f]=b[m.t]=0;b[w+(m.o===1?6:2)]=p;b[w+(m.o===1?5:3)]=4*t;return{b,t:-t,c:s.c&~(t>0?3:12),e:-1,h:s.h+1,n:s.n+(t<0?1:0),r:s.r}}
  let c=s.c;if(a===6)c&=~(t>0?3:12);for(const q of[m.f,m.t])for(const z of[0,1]){if(q===112+s.r[z])c&=~(z?2:1);if(q===s.r[z])c&=~(z?8:4)}const n=make({...s,r:null,c:0},m);return{...n,c,r:s.r}}
 b[m.t]=m.p?m.p*t:p;b[m.f]=0;let e=-1;
 if(a===1){if(m.t===s.e)b[m.t+16*t]=0;if(Math.abs(m.t-m.f)===32)e=(m.f+m.t)/2}
 if(a===6&&Math.abs(m.t-m.f)===2){const k=m.t>m.f;b[k?m.t+1:m.t-2]=0;b[(m.f+m.t)/2]=4*t}
 return{b,t:-t,c:s.c&~((RT[m.f]||0)|(RT[m.t]||0)),e,h:a===1||m.x?0:s.h+1,n:s.n+(t<0?1:0)}}
const legal=s=>gen(s).filter(m=>!check(make(s,m),s.t));
function san(s,m,fr=true){const a=Math.abs(s.b[m.f]),n=make(s,m),T=fr?FR:[,'','N','B','R','Q','K'];let r;
 if(m.o)r=m.o===1?'O-O':'O-O-O';else if(a===6&&Math.abs(m.t-m.f)===2)r=m.t>m.f?'O-O':'O-O-O';
 else if(a===1)r=(m.x?nm(m.f)[0]+'x':'')+nm(m.t)+(m.p?'='+T[m.p]:'');
 else{const o=legal(s).filter(k=>k.t===m.t&&k.f!==m.f&&s.b[k.f]===s.b[m.f]);let d='';if(o.length)d=!o.some(k=>(k.f&7)===(m.f&7))?nm(m.f)[0]:!o.some(k=>k.f>>4===m.f>>4)?nm(m.f)[1]:nm(m.f);r=T[a]+d+(m.x?'x':'')+nm(m.t)}
 return r+(check(n)?(legal(n).length?'+':'#'):'')}
const uci=m=>nm(m.f)+nm(m.t)+(m.p?EN[m.p].toLowerCase():'');
const find=(s,u)=>legal(s).find(m=>uci(m)===u)||legal(s).find(m=>uci(m)===u+'q');
function over(s){if(!legal(s).length)return check(s)?'mat':'pat';if(s.h>=100)return'nulle';const p=[...s.b].map(Math.abs).filter(x=>x&&x<6);return!p.length||(p.length===1&&(p[0]===2||p[0]===3))?'nulle':''}

function toFen(s){let o='';for(let y=0;y<8;y++){let e=0;for(let x=0;x<8;x++){const p=s.b[y*16+x];if(!p){e++;continue}if(e){o+=e;e=0}const c=y===1&&0||(Math.abs(p)===1?'P':EN[Math.abs(p)]);o+=p>0?c:c.toLowerCase()}if(e)o+=e;if(y<7)o+='/'}
 const l=(z,w)=>{const k='abcdefgh'[s.r[z]];return w?k.toUpperCase():k},c=s.r?(s.c&1?l(0,1):'')+(s.c&2?l(1,1):'')+(s.c&4?l(0,0):'')+(s.c&8?l(1,0):''):(s.c&1?'K':'')+(s.c&2?'Q':'')+(s.c&4?'k':'')+(s.c&8?'q':'');return`${o} ${s.t>0?'w':'b'} ${c||'-'} ${s.e<0?'-':nm(s.e)} ${s.h} ${s.n}`}
// Clé de position : sans compteurs, case de prise en passant seulement si la prise est possible
const key=s=>toFen({...s,e:s.e>=0&&legal(s).some(m=>m.t===s.e&&Math.abs(s.b[m.f])===1)?s.e:-1}).split(' ').slice(0,4).join(' ');
// « R » veut dire tour en anglais et roi en français : on lit l'anglais d'abord, sauf si fr
function sanMove(s,w,fr=false){const n=w.replace(/[+#!?]/g,'').replace(/0/g,'O').replace(/=?([NBRQ])$/,'=$1');const c=n.replace(/=.*/,'').slice(-2);
 const C=legal(s).filter(m=>/^O/.test(n)?Math.abs(s.b[m.f])===6&&(m.o||Math.abs(m.t-m.f)===2):nm(m.t)===c),f=l=>C.find(m=>san(s,m,l).replace(/[+#]/g,'')===n);return f(fr)||f(!fr)}
function parsePGN(t){const tag=k=>(t.match(new RegExp(`\\[${k} "([^"]*)"`))||[])[1]||'';const start=tag('FEN')||START;let x=t.replace(/^\s*\[[^\n]*\]\s*$/gm,' ').replace(/\{[^}]*\}/g,' ').replace(/;[^\n]*/g,' ');
 while(/\([^()]*\)/.test(x))x=x.replace(/\([^()]*\)/g,' ');x=x.replace(/\$\d+/g,' ').replace(/\d+\.+/g,' ');let s=fen(start);const ms=[],fr=/(^|\s)[CFTD][a-h1-8x]/.test(x),cl=[...t.replace(/^\s*\[[^%\n]*\]\s*$/gm,' ').matchAll(/\[%clk (\d+):(\d+):([\d.]+)\]/g)].map(c=>c[1]*3600+c[2]*60+ +c[3]);let bad='';
 for(const w of x.split(/\s+/)){if(!w||/^[!?]+$/.test(w))continue;if(/^(\*|1-0|0-1|1\/2-1\/2)$/.test(w))break;const m=sanMove(s,w,fr);if(!m){bad=w;break}ms.push(uci(m));s=make(s,m)}
 return{ms,bad,start,white:tag('White'),black:tag('Black'),result:tag('Result'),date:tag('UTCDate')||tag('Date'),link:tag('Link'),tc:tag('TimeControl'),clk:cl.length===ms.length?cl:null}}
/** Secondes passées sur chaque coup, d'après les pendules après chaque coup et la cadence "600+5" */
function spent(clk,tc){const m=/^(\d+)(?:\+([\d.]+))?$/.exec(tc||'');if(!clk||!m)return null;const l=[+m[1],+m[1]],i=+(m[2]||0);return clk.map((c,k)=>{const d=l[k&1]-c+i;l[k&1]=c;return Math.max(0,Math.round(d*10)/10)})}
const states=(ms,start=START)=>{const o=[fen(start)];for(const u of ms){const s=o.at(-1);o.push(make(s,find(s,u)))}return o};
function toPGN(g){const S=states(g.ms,g.start||START);const tg=[['White',g.white],['Black',g.black],['Result',g.res||'*'],['Date',(g.date||'').replace(/-/g,'.')]];if(g.start&&g.start!==START){tg.push(['SetUp','1'],['FEN',g.start]);if(/[A-Ha-h]/.test(g.start.split(' ')[2]))tg.push(['Variant','Chess960'])}
 return tg.map(([k,v])=>`[${k} "${String(v||'?').replace(/["\\]/g,'')}"]`).join('\n')+'\n\n'+g.ms.map((u,i)=>(S[i].t>0?S[i].n+'. ':i?'':S[i].n+'... ')+san(S[i],find(S[i],u),false)).join(' ')+' '+(g.res||'*')}
// Cases attaquées par la pièce en q, et attaquants d'une case
function hits(b,q){const p=b[q],a=Math.abs(p),o=[];if(a===1){const d=-16*Math.sign(p);for(const e of[d-1,d+1])if(!((q+e)&136))o.push(q+e);return o}
 const J=a===2?JN:a===3?JB:a===4?JR:JK;for(const d of J)for(let x=q+d;!(x&136);x+=d){o.push(x);if(b[x]||a===2||a===6)break}return o}
const attackers=(b,q,c)=>{const o=[];for(let i=0;i<120;i++)if(!(i&136)&&b[i]*c>0&&hits(b,i).includes(q))o.push(i);return o};
/** Position de départ Chess960 n° k (0 à 959, 518 = la classique), droits de roque écrits par colonne */
function start960(k){const r=Array(8).fill('');const put=(l,n)=>{for(let i=0;i<8;i++)if(!r[i]&&!n--){r[i]=l;return}};r[(k%4)*2+1]='B';k=k/4|0;r[(k%4)*2]='B';k=k/4|0;put('Q',k%6);k=k/6|0;const[a,b]=[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]][k];put('N',a);put('N',b-1);for(const l of'RKR')put(l,0);
 const l=r.join(''),c='abcdefgh'[l.lastIndexOf('R')]+'abcdefgh'[l.indexOf('R')];return`${l.toLowerCase()}/pppppppp/8/8/8/8/PPPPPPPP/${l} w ${c.toUpperCase()}${c} - 0 1`}
const mat=(s,c)=>{let v=0;for(const p of s.b)if(p*c>0)v+=V[p*c];return v};
export{start960,V,FR,JB,JR,JK,START,nm,sq,fen,toFen,key,att,check,gen,make,legal,san,sanMove,uci,find,over,parsePGN,spent,toPGN,states,hits,attackers,mat}
