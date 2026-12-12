// One source of truth for objects, equations and teaching steps. No DOM or timers.
export const defaults={count:{n:5},add:{a:3,b:2},subtract:{n:5,take:2},multiply:{groups:3,per:2},zero:{n:4},compare:{a:3,b:5},subitize:{n:4},numberline:{start:3,target:6},skip:{size:2,hops:4},bonds:{n:6},double:{n:4},half:{n:8},odd:{n:7},place:{n:23},regroup:{a:27,b:18,mode:'add'},share:{n:10,people:3},fractions:{den:4},patterns:{kind:'ab'},shapes:{kind:'triangle'},everyday:{length:6},clock:{hour:3,minute:0,target:30},money:{price:7},symmetry:{},balance:{a:3,total:8},mental:{a:98,b:97},complement:{n:37},eleven:{n:57},squarefive:{n:35},lines:{a:12,b:13},soroban:{target:23}};
export const variants={count:[{n:0},{n:3},{n:5},{n:8},{n:10}],add:[{a:3,b:2},{a:4,b:3},{a:2,b:0}],subtract:[{n:5,take:2},{n:8,take:3},{n:3,take:3}],multiply:[{groups:3,per:2},{groups:2,per:4},{groups:3,per:0}],compare:[{a:3,b:5},{a:4,b:4},{a:5,b:2}],place:[{n:23},{n:35},{n:42}],regroup:[{a:27,b:18,mode:'add'},{a:52,b:27,mode:'subtract'},{a:23,b:8,mode:'subtract'}],share:[{n:10,people:3},{n:12,people:3},{n:8,people:2}],subitize:[{n:3},{n:4},{n:5}],skip:[{size:2,hops:4},{size:5,hops:4},{size:10,hops:4}],bonds:[{n:6},{n:3},{n:8}],double:[{n:3},{n:4},{n:5}],half:[{n:6},{n:8},{n:10}],odd:[{n:7},{n:8},{n:9}],fractions:[{den:2},{den:4},{den:6}],patterns:[{kind:'ab'},{kind:'aab'},{kind:'abc'}],shapes:[{kind:'triangle'},{kind:'square'},{kind:'circle'}],everyday:[{length:4},{length:6},{length:8}],clock:[{hour:3,minute:0,target:30},{hour:6,minute:0,target:15}],money:[{price:7},{price:8},{price:10}],balance:[{a:3,total:8},{a:4,total:10}],mental:[{a:98,b:97},{a:94,b:96},{a:91,b:92}],complement:[{n:37},{n:58},{n:79}],eleven:[{n:23},{n:57},{n:89}],squarefive:[{n:25},{n:35},{n:65}],lines:[{a:12,b:13},{a:23,b:12},{a:24,b:13},{a:10,b:12}]};
export function initialState(id,params={}){if(!defaults[id])throw Error('Unknown activity');return {id,p:{...defaults[id],...params},touched:[],points:[],step:0,value:0,visible:false,answer:null,feedback:null,beads:[0,0],upper:[false,false],rotation:0};}
const unique=(list,value)=>list.includes(value)?list:[...list,value];
export function lineModel(a,b){const at=Math.floor(a/10),ao=a%10,bt=Math.floor(b/10),bo=b%10;const hundreds=at*bt,tens=at*bo+ao*bt,ones=ao*bo;return {at,ao,bt,bo,hundreds,tens,ones,carryOnes:Math.floor(ones/10),carryTens:Math.floor((tens+Math.floor(ones/10))/10),result:hundreds*100+tens*10+ones};}
export function clockTime(s){const total=s.p.minute+s.value;return {hour:((s.p.hour-1+Math.floor(total/60))%12)+1,minute:total%60};}
export function expected(s){const p=s.p;switch(s.id){case'count':case'zero':return p.n;case'odd':return Math.floor(p.n/2);case'add':return p.b;case'subtract':return p.take;case'multiply':return p.groups;case'compare':return Math.min(p.a,p.b);case'bonds':return 10-p.n;case'double':return p.n;case'half':return p.n;case'share':return Math.floor(p.n/p.people)*p.people;case'regroup':case'mental':case'complement':case'eleven':case'squarefive':return 3;case'place':return 1;case'skip':return p.hops;case'shapes':return {triangle:3,square:4,circle:0}[p.kind];case'symmetry':case'lines':return 3;default:return 1;}}
export function complete(s){const p=s.p;switch(s.id){case'count':case'zero':case'subtract':case'add':case'multiply':case'compare':case'bonds':case'odd':case'shapes':case'symmetry':case'lines':return s.touched.length>=expected(s);case'double':case'half':case'share':case'skip':case'regroup':case'place':case'mental':case'complement':case'eleven':case'squarefive':return s.step>=expected(s);case'numberline':return p.start+s.value===p.target;case'fractions':return s.touched.length>0;case'patterns':case'subitize':return s.answer===true;case'everyday':return s.value===p.length;case'clock':return clockTime(s).hour===p.hour&&clockTime(s).minute===p.target;case'money':return s.value>=p.price;case'balance':return s.value+p.a===p.total;case'soroban':return (s.beads[0]+(s.upper[0]?5:0))*10+s.beads[1]+(s.upper[1]?5:0)===p.target;default:return false;}}
export function reduce(s,action){const p=s.p;let n={...s,feedback:null};if(action.type==='RESET')return initialState(s.id,p);if(action.type==='SHOW'){return {...n,visible:true,answer:null};}if(action.type==='HIDE')return {...n,visible:false};
 if(action.type==='STEP'){
  switch(s.id){case'lines':{
   const m=lineModel(p.a,p.b),cols=m.bt+m.bo,total=(m.at+m.ao)*cols;
   const group=i=>{const x=Math.floor(i/cols),y=i%cols;return x<m.at&&y<m.bt?0:x<m.at||y<m.bt?1:2;};
   const next=Array.from({length:total},(_,i)=>i).find(i=>!s.points.includes(i)&&!s.touched.includes(group(i)));
   if(next!==undefined)return reduce(s,{type:'POINT',index:next});
   const empty=[0,1,2].find(i=>!s.touched.includes(i));return empty===undefined?s:reduce(s,{type:'TOUCH',index:empty});
  }case'count':case'zero':case'subtract':case'add':case'multiply':case'compare':case'bonds':case'odd':case'shapes':case'symmetry':{const next=Array.from({length:expected(s)},(_,i)=>i).find(i=>!s.touched.includes(i));return next===undefined?s:reduce(s,{type:'TOUCH',index:next});}
  case'half':case'share':{const index=Array.from({length:p.n},(_,i)=>i).find(i=>!s.touched.includes(i));return index===undefined?s:reduce(s,{type:'TOUCH',index});}
  case'double':case'skip':case'regroup':case'place':case'mental':case'complement':case'eleven':case'squarefive':return {...n,step:Math.min(s.step+1,expected(s))};
  case'numberline':return p.start+s.value===p.target?s:reduce(s,{type:'CHANGE',amount:p.start+s.value<p.target?1:-1});
  case'subitize':return {...n,visible:!s.visible};
  default:return s;}
 }
 if(action.type==='POINT'&&s.id==='lines'){
  const m=lineModel(p.a,p.b),cols=m.bt+m.bo,rows=m.at+m.ao,i=action.index;
  if(!Number.isInteger(i)||i<0||i>=rows*cols||s.points.includes(i))return s;
  const weight=k=>{const x=Math.floor(k/cols),y=k%cols;return x<m.at&&y<m.bt?0:x<m.at||y<m.bt?1:2;},group=weight(i);
  if(s.touched.includes(group))return s;
  const points=unique(s.points,i),needed=[m.hundreds,m.tens,m.ones][group],counted=points.filter(k=>weight(k)===group).length;
  return {...n,points,touched:counted===needed?unique(s.touched,group):s.touched};
 }
 if(action.type==='TOUCH'){
  const i=action.index;if(!Number.isInteger(i)||i<0)return s;
  let limit=expected(s);if(s.id==='fractions')limit=p.den;if(['subtract','half','share'].includes(s.id))limit=p.n;
  if(i>=limit)return s;
  if(s.id==='fractions')return {...n,touched:s.touched.includes(i)?s.touched.filter(k=>k!==i):[...s.touched,i]};
  // Repeated taps never count twice. Subtraction is capped at the requested amount.
  if(s.touched.includes(i)||s.touched.length>=expected(s))return s;
  const touched=unique(s.touched,i);return {...n,touched,...(['half','share'].includes(s.id)?{step:touched.length}:{})};
 }
 if(action.type==='CHANGE'){
  if(!Number.isFinite(action.amount))return s;
  const limits={numberline:[-p.start,10-p.start],balance:[0,12],money:[0,25],everyday:[0,10]};
  if(!limits[s.id])return s;const [min,max]=limits[s.id];n.value=Math.max(min,Math.min(max,s.value+action.amount));return n;
 }
 if(action.type==='CHOOSE'){
  if(s.id==='symmetry')return {...n,feedback:'retry'};
  if(s.id==='subitize')return {...n,answer:Number(action.value)===p.n,visible:Number(action.value)===p.n,feedback:Number(action.value)===p.n?'good':'retry'};
  if(s.id==='patterns'){const pattern=p.kind==='ab'?[0,1]:p.kind==='aab'?[0,0,1]:[0,1,2];const answer=pattern[5%pattern.length];return {...n,answer:Number(action.value)===answer,feedback:Number(action.value)===answer?'good':'retry'};}
  if(s.id==='everyday')return {...n,value:Number(action.value)};
 }
 if(action.type==='MINUTES')return {...n,value:(s.value+5)%720};
 if(action.type==='BEAD'){const c=action.column;if(c!==0&&c!==1)return s;const beads=[...s.beads],upper=[...s.upper];if(action.upper)upper[c]=!upper[c];else{if(!Number.isInteger(action.index)||action.index<0||action.index>3)return s;beads[c]=beads[c]===action.index+1?action.index:action.index+1;}return {...n,beads,upper};}
 if(action.type==='ROTATE')return {...n,rotation:s.rotation+90};
 return s;
}
