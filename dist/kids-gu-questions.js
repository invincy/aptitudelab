const prompts={
c1:'અહીં કેટલા stars છે?',c2:'ખાલી basket માં કેટલા apples છે?',c3:'9 પછી તરત કયો number આવે?',c4:'અહીં કેટલા stars છે?',c5:'16 પહેલાં તરત કયો number આવે?',
co1:'5 અને 8 માં કયો number મોટો છે?',co2:'3 અને 7 માં કયો number નાનો છે?',co3:'9 એ 6 કરતાં કેટલો વધારે છે?',co4:'બંને groups માં four વસ્તુઓ છે. તેઓ કેવા છે?',co5:'2, 7, 4 ને નાના number થી મોટા ક્રમમાં મૂકો.',
a1:'2 stars અને 3 stars ભેગા થયા. કુલ કેટલા?',a2:'6 + 2 કેટલા?',a3:'5 + 0 કેટલા?',a4:'8 + 5 કેટલા?',a5:'Missing number શોધો: 7 + ? = 10',
s1:'8 balloons માંથી 3 દૂર કર્યા. કેટલા બાકી?',s2:'6 − 0 કેટલા?',s3:'7 − 7 કેટલા?',s4:'એક tower માં 9 blocks અને બીજામાં 5 છે. ફરક કેટલો?',s5:'13 − 5 કેટલા?',
p1:'3 tens અને 4 ones મળીને કેટલા?',p2:'One ten માં કેટલી ones છે?',p3:'23 માં one ten ખોલતાં શું મળે?',p4:'62 માં digit 6 ની value કેટલી છે?',p5:'23 − 8 કેટલા?',
rg1:'27 + 18 કેટલા?',rg2:'8 ones અને 5 ones જોડતાં શું exchange કરીએ?',rg3:'52 − 27 કેટલા?',rg4:'40 માં one ten ખોલતાં શું મળે?',rg5:'કયા sum માં ones ને ten બનાવવાની જરૂર નથી?',
m1:'4 stars ના 3 groups મળીને કેટલા?',m2:'2 × 5 જેટલું જ કયું છે?',m3:'3-by-4 array ફેરવ્યો. હવે કેટલી વસ્તુઓ છે?',m4:'5 × 1 કેટલા?',m5:'4 × 0 કેટલા?',
d1:'12 stars ને 3 મિત્રો વચ્ચે સરખે વહેંચતાં દરેકને કેટલા?',d2:'10 whole stars ને 3 મિત્રો વચ્ચે સરખે વહેંચતાં કેટલા બાકી?',d3:'Zero stars ને 4 મિત્રો વચ્ચે વહેંચતાં દરેકને કેટલા?',d4:'18 ÷ 6 કેટલા?',d5:'20 માંથી 5 ના કેટલા groups બનાવી શકાય?',
f1:'બે સરખા ભાગમાંથી એક ભાગ એટલે શું?',f2:'4 સરખા parts માંથી 3 પસંદ કર્યા. કયો fraction?',f3:'આખું બનાવવા કેટલા quarters જોઈએ?',f4:'One half જેટલું જ કયું છે?',f5:'એક whole ના અસમાન parts ને each one quarter કહી શકાય?',
pa1:'Pattern પૂરો કરો: circle, star, circle, star, ?',pa2:'2, 4, 6, 8 પછી કયો number?',pa3:'Pattern પૂરો કરો: A, A, B, A, A, B, ?',pa4:'5, 10, 15 પછી કયો number?',pa5:'10, 9, 8 પછી કયો number?',
sh1:'Triangle ની કેટલી સીધી sides હોય?',sh2:'Square ને બાજુએ ફેરવ્યો. હવે તે શું છે?',sh3:'Circle ના કેટલા corners હોય?',sh4:'Four સરખી sides અને four square corners ધરાવતો shape કયો?',sh5:'Rectangle ની કેટલી સીધી sides હોય?',
e1:'Toy ની કિંમત ₹7 છે. ₹10 આપ્યા. કેટલા પાછા મળે?',e2:'Minute hand 12 અને hour hand 3 પર છે. કેટલો સમય?',e3:'ઘડિયાળમાં 4:30 છે. Four પછી કેટલા minutes?',e4:'Pencil ruler પર 0 cm થી 6 cm સુધી છે. Length કેટલી?',e5:'બે stickers each ₹4 ના છે. કુલ કિંમત કેટલી?',
v1:'Ten બનાવીને ઉમેરો: 9 + 6 = ?',v2:'Ten groups માંથી one group ઓછો: 7 × 9 = ?',v3:'23 × 11 કેટલા?',v4:'57 × 11 કેટલા?',v5:'98 × 97 કેટલા?'
};
const choices={Equal:'સરખાં',Different:'અલગ',Empty:'ખાલી',Yes:'હા',No:'ના',Always:'હંમેશાં',Circle:'Circle',Star:'Star',Triangle:'Triangle','Still a square':'Square જ છે','A circle':'Circle','A triangle':'Triangle',Square:'Square'};
export function addGujaratiQuestions(challenges,labs){for(const l of labs)for(const q of challenges[l.id]){
 const i=Number(q.id.match(/new-(\d+)$/)?.[1]??0);let prompt=prompts[q.id];
 if(!prompt){const templates={zero:`Basket ની બધી ${i+1} berries દૂર કરી. કેટલી બાકી?`,subitize:'કેટલા dots છે?',numberline:`${i+2} થી જમણી તરફ એક પગલું. ક્યાં પહોંચ્યા?`,skip:`Twos માં ગણો: 0, 2, 4... Jump ${i+1} પર કયો number?`,bonds:`${i+3} + ? = 10`,double:`${i+2} નો double કેટલો?`,half:`${(i+2)*2} ને બેમાં સરખે વહેંચો. Each કેટલા?`,odd:`${i*2+3} berries ની જોડીઓ કરતાં કેટલી એકલી બચે?`,clock:`Minute hand ${i+1} પર છે. કેટલા minutes?`,money:`₹${i+3} ની વસ્તુ માટે ₹10 આપ્યા. કેટલા પાછા?`,symmetry:`Tile mirror થી ${i+1} જગ્યાઓ ડાબી તરફ છે. Reflection કેટલી જગ્યાઓ જમણી તરફ?`,balance:`${i+2} + ? = ${i+6}`,complement:`${23+i*9} + ? = 100`,eleven:`${23+i*11} × 11 = ?`,squarefive:`${15+i*10}² = ?`,lines:`${12+i} × 13 = ?`,soroban:`ઉપરનો one bead અને નીચેના ${i} beads beam પાસે છે. Value કેટલી?`};prompt=templates[l.id]??q.prompt.en;}
 q.prompt.gu=prompt;q.why.gu=l.idea.gu;
 for(const c of q.choices)c.gu=choices[c.en]??c.en.replace(/tens?/g,'tens').replace(/ones?/g,'ones').replace('and','અને');
}}
