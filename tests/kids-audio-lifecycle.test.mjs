import test from 'node:test';import assert from 'node:assert/strict';
test('replay and navigation invalidate stale audio events and promise rejections',async()=>{
 const audios=[],events=[];let cancelled=0;
 globalThis.localStorage={getItem:()=>null,setItem:()=>{}};globalThis.speechSynthesis={cancel:()=>cancelled++};
 globalThis.Audio=class{constructor(src){this.src=src;this.currentTime=0;this.duration=20;audios.push(this);}play(){return new Promise((r,j)=>{this.resolve=r;this.reject=j;});}pause(){this.paused=true;}removeAttribute(){}load(){}};
 const {playRecording,cancelSound,toggleSound}=await import('../dist/kids-sound.js');
 playRecording('audio/old.mp3',{onError:()=>events.push('old error'),onTime:()=>events.push('old time'),onEnd:()=>events.push('old end')});
 playRecording('audio/new.mp3',{onTime:()=>events.push('new time')});
 const [old,current]=audios;assert.equal(old.paused,true);old.ontimeupdate();old.onended();old.onerror();old.reject(Error('late'));await Promise.resolve();assert.deepEqual(events,[]);
 assert.equal(current.playbackRate,1);current.ontimeupdate();assert.deepEqual(events,['new time']);cancelSound();current.ontimeupdate();assert.deepEqual(events,['new time']);assert.equal(current.paused,true);
 toggleSound();assert.equal(playRecording('audio/muted.mp3'),false);assert.equal(audios.length,2);assert.ok(cancelled>=4);
});
