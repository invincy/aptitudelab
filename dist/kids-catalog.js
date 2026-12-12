import {labs as originalLabs,challenges as originalChallenges,kidSources} from './kids-content.js?v=kids-20261213';
import {guLessons} from './kids-gu.js?v=kids-20261213';
import {addGujaratiQuestions} from './kids-gu-questions.js?v=kids-20261213';
export {kidSources};
const b=(en,hi)=>({en,hi});
const extra=[
 ['zero','0','start','What is zero?','शून्य क्या है?','Empty the basket','टोकरी खाली करो','Take away every berry. An empty basket has zero berries.','हर berry हटाओ। खाली टोकरी में zero berries होती हैं।'],
 ['subitize','●','start','Spot the number','देखकर पहचानो','Look, hide, remember','देखो, छिपाओ, पहचानो','Notice the small dot pattern, then hide it. Recognising a small group without counting is called subitising.','Dots का छोटा pattern देखो, फिर छिपाओ। छोटी मात्रा को बिना एक-एक गिने पहचानना subitising है।'],
 ['numberline','↗','start','Hop along numbers','Numbers पर चलो','Move one step at a time','एक-एक कदम चलो','One step right adds one. One step left takes one away. Zero is a number too.','दाईं ओर एक कदम से one जुड़ता है। बाईं ओर एक कदम से one घटता है। Zero भी एक number है।'],
 ['skip','↠','build','Count in jumps','छलांगों में गिनो','Hop in twos, fives or tens','दो, पांच या दस की छलांग','Equal jumps help count equal groups. The landing numbers are multiples of the jump size.','बराबर छलांगें बराबर groups गिनती हैं। जहां उतरते हैं, वे jump size के multiples हैं।'],
 ['bonds','10','start','Friends that make ten','दस के दोस्त','Fill the ten-frame','Ten-frame पूरा करो','Count the empty spaces. The filled spaces and empty spaces together always make ten.','खाली जगहें गिनो। भरी और खाली जगहें मिलकर हमेशा ten होती हैं।'],
 ['double','×2','build','Make a double','दोगुना बनाओ','Copy the same group','उतना ही group बनाओ','Doubling joins two equal groups. Double four means four plus four, which is eight.','दोगुना करने में दो बराबर groups मिलते हैं। Four का double, four plus four यानी eight है।'],
 ['half','½','build','Share into halves','आधा-आधा बांटो','Share fairly between two','दो में बराबर बांटो','A half is one of two equal shares. Sharing eight equally between two gives four each.','Half दो बराबर हिस्सों में से एक है। Eight को दो में बराबर बांटने पर four each मिलते हैं।'],
 ['odd','↔','build','Find the pairs','जोड़ियां बनाओ','Pair every berry','हर berry की जोड़ी बनाओ','Even numbers make complete pairs. Odd numbers have one object left without a partner.','Even numbers में सभी की जोड़ी बनती है। Odd numbers में one वस्तु बिना साथी बचती है।'],
 ['clock','◷','build','Tell the time','समय बताओ','Move the hands','घड़ी की सुइयां चलाओ','The short hand shows hours, the long hand minutes. The hour hand moves gradually as minutes pass.','छोटी सुई hours और लंबी सुई minutes बताती है। Minutes बीतने पर hour hand भी धीरे चलती है।'],
 ['money','₹','build','Visit the little shop','छोटी दुकान चलें','Pay for the berries','Berries के पैसे दो','Add the values of the coins. Compare what you paid with the price to find money still needed or change.','Coins की values जोड़ो। दिए पैसों और price का अंतर बताता है कि और कितना देना या वापस लेना है।'],
 ['symmetry','◇','build','Make a mirror picture','आईने जैसा चित्र','Touch a tile and its reflection','Tile और उसकी परछाईं छुओ','A reflection is the same distance on the other side of the mirror line. The two sides match.','Reflection mirror line की दूसरी तरफ उतनी ही दूरी पर होता है। दोनों sides मिलती हैं।'],
 ['balance','=','build','Find the missing number','छिपा number खोजो','Make both sides equal','दोनों तरफ बराबर करो','The equals sign says both sides have the same value. Add the missing amount to balance the two sides.','Equals sign बताता है कि दोनों तरफ value बराबर है। Missing amount जोड़कर दोनों sides बराबर करो।'],
 ['complement','100','stretch','Friends that make 100','सौ के दोस्त','Find the gap to one hundred','Hundred तक का अंतर खोजो','Count on to the next ten, then to one hundred. The two parts together are the complement.','पहले अगली ten तक, फिर hundred तक गिनो। दोनों हिस्से मिलकर complement बनते हैं।'],
 ['eleven','×11','stretch','Multiply by eleven','ग्यारह से गुणा','Ten groups and one more','दस groups और एक group','Multiply by ten and add one more copy. Carry when a column reaches ten; never just join digits.','Ten से multiply करो और एक copy और जोड़ो। किसी column में ten होने पर carry करो; digits केवल चिपकाओ मत।'],
 ['squarefive','²','stretch','Square numbers ending in 5','पांच वाले numbers का square','See why the shortcut works','Shortcut का कारण देखो','For a two-digit number ending in five, multiply its tens digit by the next whole number, then multiply that result by one hundred and add twenty-five.','Five पर खत्म two-digit number में tens digit को अगले whole number से multiply करो। उस result को hundred से multiply करके twenty-five जोड़ो।'],
 ['lines','╳','stretch','Multiply with crossing lines','Crossing lines से गुणा','Build lines. Count crossings.','Lines बनाओ, crossings गिनो','Each digit makes a bundle of lines. Crossings stand for partial products. Combine matching place values and carry when needed.','हर digit का line bundle बनता है। Crossings partial products हैं। समान place values जोड़ो और जरूरत पर carry करो।'],
 ['soroban','▤','stretch','Meet the Japanese abacus','Japanese abacus से मिलें','Move beads towards the beam','Beads को बीच की पट्टी तक लाओ','On each rod, the upper bead is worth five and each lower bead one. Only beads touching the central beam count. Columns are tens and ones.','हर rod पर ऊपर का bead five और नीचे का हर bead one है। बीच की पट्टी तक आए beads ही गिने जाते हैं। Columns tens और ones हैं।']
].map(([id,icon,stage,en,hi,men,mhi,ien,ihi])=>({id,icon,stage,color:stage==='stretch'?'butter':stage==='build'?'mint':'violet',title:b(en,hi),desc:b(men,mhi),mission:b(men,mhi),idea:b(ien,ihi)}));
const names={count:b('Let’s start counting','चलो गिनें'),add:b('What is addition?','जोड़ना सीखें'),subtract:b('What is subtraction?','घटाना सीखें'),multiply:b('What is multiplication?','गुणा सीखें')};
const simpleMissions={count:b('Tap each star once.','हर star को एक बार छुओ।'),add:b('Bring the groups together.','दोनों groups को मिलाओ।'),subtract:b('Take the requested balloons away.','जितने कहे हैं, उतने balloons हटाओ।'),multiply:b('Fill each bowl with the same number of berries.','हर bowl में बराबर berries रखो।')};
const simpleIdeas={multiply:b('Multiplication counts equal groups. Count the groups and how many are in each. Turning an array changes its arrangement, not its total.','Multiplication बराबर groups को गिनता है। Groups और हर group की वस्तुएं गिनो। Array घुमाने से जगह बदलती है, total नहीं।'),double:b('Doubling joins two equal copies of a group. Count both groups to check the new total.','Double में एक जैसे दो groups मिलते हैं। दोनों groups गिनकर total जांचो।'),half:b('A half is one of two equal shares. Put both halves together to recover the whole.','Half दो बराबर हिस्सों में से एक है। दोनों halves मिलाकर पूरा group फिर पाओ।')};
export const labs=[...originalLabs,...extra].map(l=>({...l,title:{...(names[l.id]||l.title),gu:guLessons[l.id][0]},mission:{...(simpleMissions[l.id]||l.mission),gu:guLessons[l.id][1]},idea:{...(simpleIdeas[l.id]||l.idea),gu:guLessons[l.id][2]}}));
export const homeOrder=['count','add','subtract','multiply','zero','compare','subitize','numberline','bonds','place','regroup','skip','share','double','half','odd','fractions','patterns','shapes','symmetry','everyday','clock','money','balance','mental','complement','eleven','squarefive','lines','soroban'];
export const challenges={...originalChallenges};
const question=(id,i,prompt,value,why)=>{const values=[value,value+1,Math.max(0,value-1)===value?value+2:Math.max(0,value-1)],shift=i%3;return {id:`${id}-new-${i}`,prompt,choices:[...values.slice(3-shift),...values.slice(0,3-shift)].map(n=>b(String(n),String(n))),answer:shift,why};};
const qs={
 zero:i=>[b(`A basket had ${i+1} berries. All left. How many remain?`,`टोकरी की सभी ${i+1} berries हटा दीं। कितनी बचीं?`),0,b('Nothing left means zero.','कुछ नहीं बचा यानी zero।')],
 subitize:i=>[b('How many dots?','कितने dots?'),i+1,b(`The pattern contains ${i+1} dots.`, `Pattern में ${i+1} dots हैं।`)],
 numberline:i=>[b(`Start at ${i+2}. Hop one right. Where are you?`,`${i+2} से एक कदम दाईं ओर चलो। कहां पहुंचे?`),i+3,b('One step right adds one.','दाईं ओर एक कदम से one जुड़ता है।')],
 skip:i=>[b(`Count in twos: 0, 2, 4, … What is landing ${i+1}?`,`दो की छलांग: 0, 2, 4, … छलांग ${i+1} पर कौन सा number?`),(i+1)*2,b('Every hop adds two.','हर छलांग में two जुड़ते हैं।')],
 bonds:i=>[b(`${i+3} + ? = 10`,`${i+3} + ? = 10`),7-i,b('Fill the empty spaces to make ten.','खाली जगह भरकर ten बनाओ।')],
 double:i=>[b(`What is double ${i+2}?`,`${i+2} का double कितना?`),(i+2)*2,b('Join two copies of the same group.','उतने ही दूसरे group को जोड़ो।')],
 half:i=>[b(`Share ${(i+2)*2} fairly between two. How many each?`,`${(i+2)*2} को दो में बराबर बांटो। हर एक को कितने?`),i+2,b('Both shares must be equal.','दोनों हिस्से बराबर होने चाहिए।')],
 odd:i=>[b(`After pairing ${i*2+3} berries, how many are unpaired?`,`${i*2+3} berries की जोड़ियां बनाने पर कितनी अकेली बचेंगी?`),1,b('An odd number leaves one without a partner.','Odd number में one अकेली बचती है।')],
 clock:i=>[b(`The minute hand is on ${i+1}. How many minutes?`,`Minute hand ${i+1} पर है। कितने minutes?`),(i+1)*5,b('Each number on a clock is five minutes.','घड़ी के हर number का अंतर five minutes है।')],
 money:i=>[b(`Pay ₹10 for something costing ₹${i+3}. What change?`,`₹${i+3} की चीज के लिए ₹10 दिए। कितने वापस?`),7-i,b('Change is money paid minus price.','वापस पैसे = दिए पैसे − price।')],
 symmetry:i=>[b(`A tile is ${i+1} spaces left of the mirror. How far right is its reflection?`,`Tile mirror से ${i+1} जगह बाईं ओर है। Reflection कितनी जगह दाईं ओर?`),i+1,b('Both sides have equal distance from the mirror.','दोनों sides की mirror से दूरी बराबर है।')],
 balance:i=>[b(`${i+2} + ? = ${i+6}`,`${i+2} + ? = ${i+6}`),4,b('Four more makes both sides equal.','Four जोड़ने पर दोनों तरफ बराबर होता है।')],
 complement:i=>[b(`${23+i*9} + ? = 100`,`${23+i*9} + ? = 100`),77-i*9,b('Count up to one hundred.','Hundred तक का अंतर गिनो।')],
 eleven:i=>[b(`${23+i*11} × 11 = ?`,`${23+i*11} × 11 = ?`),(23+i*11)*11,b('Multiply by ten, then add the original number.','Ten से multiply करके original number जोड़ो।')],
 squarefive:i=>[b(`${15+i*10}² = ?`,`${15+i*10}² = ?`),(15+i*10)**2,b('Use n(n+1) × 100 + 25 for (10n+5)².','(10n+5)² = n(n+1) × 100 + 25।')],
 lines:i=>[b(`${12+i} × 13 = ?`,`${12+i} × 13 = ?`),(12+i)*13,b('Count crossings by place value and carry.','Place value के अनुसार crossings गिनकर carry करो।')],
 soroban:i=>[b(`One upper bead and ${i} lower beads touch the beam. What value?`,`ऊपर का one bead और नीचे के ${i} beads पट्टी तक हैं। Value कितनी?`),5+i,b('The upper bead is five, each lower bead one.','ऊपर five, नीचे हर bead one।')]
};
for(const l of extra)challenges[l.id]=Array.from({length:5},(_,i)=>{const [p,v,w]=qs[l.id](i);const q=question(l.id,i,p,v,w);if(l.id==='subitize')q.visual={dots:v};return q;});
addGujaratiQuestions(challenges,labs);
export const researchSources=[
 {name:'League of Japan Abacus Associations · Soroban',url:'https://www.shuzan.jp/english/preliminary/'},
 {name:'NRICH · Subitising',url:'https://nrich.maths.org/articles/subitising'},
 {name:'NRICH · Multiplication methods and crossing lines',url:'https://nrich.maths.org/problems/method-multiplying-madness'},
 {name:'University of Hawaiʻi · Area, lines, intersections and carrying',url:'https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/area-model-for-multiplication/'},
 {name:'NRICH · Surprising Split (multiplication by 11)',url:'https://nrich.maths.org/problems/surprising-split'},
 {name:'NRICH · Doing and Undoing (doubling and halving)',url:'https://nrich.maths.org/problems/doing-and-undoing'}
];
