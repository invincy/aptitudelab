import {countRecordings} from './count-recordings.js?v=kids-20261213';
let currentAudio=null;
let playbackGeneration=0;
let effectContext=null;
const activeEffects=new Set();
let enabled=true;
try{enabled=localStorage.getItem('aptitudelab-count-sound')!=='off';}catch{}
export const soundEnabled=()=>enabled;
export function cancelSound(){playbackGeneration++;for(const o of activeEffects){try{o.stop();}catch{}}activeEffects.clear();effectContext?.suspend?.().catch(()=>{});if(currentAudio){currentAudio.pause();currentAudio.removeAttribute?.('src');currentAudio.load?.();}currentAudio=null;globalThis.speechSynthesis?.cancel();}
export function toggleSound(){enabled=!enabled;cancelSound();try{localStorage.setItem('aptitudelab-count-sound',enabled?'on':'off');}catch{}return enabled;}
export function playRecording(src,{rate=1,onTime=()=>{},onEnd=()=>{},onError=()=>{}}={}){
 cancelSound();if(!enabled||!globalThis.Audio)return false;const generation=playbackGeneration;
 const clip=new Audio(new URL(src,import.meta.url).href);currentAudio=clip;clip.preload='metadata';clip.playbackRate=rate;
 clip.ontimeupdate=()=>{if(generation===playbackGeneration)onTime(clip.currentTime,clip.duration);};
 clip.onended=()=>{if(generation===playbackGeneration){currentAudio=null;onEnd();}};
 clip.onerror=()=>{if(generation===playbackGeneration){currentAudio=null;onError();}};
 const attempt=clip.play();attempt?.catch(()=>{if(generation===playbackGeneration){currentAudio=null;onError();}});return true;
}
export function speakText(text,locale='en',onEnd=()=>{}){
 cancelSound();if(!enabled||!globalThis.speechSynthesis||!globalThis.SpeechSynthesisUtterance)return false;
 const generation=playbackGeneration,u=new SpeechSynthesisUtterance(text);u.lang=locale==='hi'?'hi-IN':locale==='gu'?'gu-IN':'en-IN';u.rate=1.1;
 u.onend=()=>{if(generation===playbackGeneration)onEnd();};globalThis.speechSynthesis.speak(u);return true;
}
export function gentleTone(success=false){
 if(!enabled)return;try{const AudioCtx=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AudioCtx)return;effectContext??=new AudioCtx();effectContext.resume().catch(()=>{});const t=effectContext.currentTime,o=effectContext.createOscillator(),g=effectContext.createGain();o.type='sine';o.frequency.setValueAtTime(success?660:440,t);o.frequency.exponentialRampToValueAtTime(success?880:550,t+.09);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.035,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.14);o.connect(g);g.connect(effectContext.destination);activeEffects.add(o);o.start(t);o.stop(t+.15);o.onended=()=>{activeEffects.delete(o);o.disconnect();g.disconnect();if(!activeEffects.size)effectContext.suspend().catch(()=>{});};}catch{}
}
const hindi=['शून्य','एक','दो','तीन','चार','पांच','छह','सात','आठ','नौ','दस','ग्यारह','बारह','तेरह','चौदह','पंद्रह','सोलह','सत्रह','अठारह','उन्नीस','बीस'];
const gujarati=['શૂન્ય','એક','બે','ત્રણ','ચાર','પાંચ','છ','સાત','આઠ','નવ','દસ','અગિયાર','બાર','તેર','ચૌદ','પંદર','સોળ','સત્તર','અઢાર','ઓગણીસ','વીસ'];
export function speakCount(number,locale='en'){
 if(!enabled)return false;
 cancelSound();
 const clip=countRecordings[`${locale}-${number}`];
 if(clip&&globalThis.Audio){return playRecording(clip,{onError:()=>browserCount(number,locale)});}
 return browserCount(number,locale);
}
function browserCount(number,locale){
 if(!enabled||!globalThis.speechSynthesis||!globalThis.SpeechSynthesisUtterance)return false;
 // Replace stale speech when taps are fast; never keep a backlog of old counts.
 const speech=globalThis.speechSynthesis;
 const utterance=new SpeechSynthesisUtterance(locale==='hi'?(hindi[number]??String(number)):locale==='gu'?(gujarati[number]??String(number)):String(number));
 utterance.lang=locale==='hi'?'hi-IN':locale==='gu'?'gu-IN':'en-IN';utterance.rate=1.1;
 const voice=speech.getVoices().find(v=>v.lang.toLowerCase().startsWith(['hi','gu'].includes(locale)?locale:'en'));
 if(voice)utterance.voice=voice;
 speech.speak(utterance);return true;
}
