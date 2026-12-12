import {lessonRecordings} from './kids-recordings.js?v=kids-20261213';
import {playRecording,speakText,cancelSound,soundEnabled} from './kids-sound.js?v=kids-20261213';
let version=0;
// Narration timing uses the actual media clock, never chained setTimeout guesses.
export function narration(id,locale,text,{onTime=()=>{},onEnd=()=>{},onStatus=()=>{}}={}){
 stopNarration();if(!soundEnabled())return false;const current=version,r=lessonRecordings[`${id}-${locale}`];
 const ended=()=>{if(current===version)onEnd();};
 if(r){onStatus('recording');return playRecording(r.src,{rate:r.playbackRate??1,onTime:(t,d)=>{if(current===version)onTime(t,d);},onEnd:ended,onError:()=>{if(current===version)onStatus('unavailable');}});}
 onStatus('device');return speakText(text,locale,ended);
}
export function stopNarration(){version++;cancelSound();}
