import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import crypto from 'node:crypto';
import {labs} from '../dist/kids-catalog.js';import {lessonRecordings} from '../dist/kids-recordings.js';
test('every lesson has both final-speed recordings with exact verified bytes',()=>{
 const receipts=JSON.parse(fs.readFileSync(new URL('../docs/narration-receipts.json',import.meta.url)));const keys=labs.flatMap(l=>['hi','gu'].map(locale=>`${l.id}-${locale}`));assert.deepEqual(Object.keys(receipts).sort(),keys.sort());assert.deepEqual(Object.keys(lessonRecordings).sort(),keys.sort());let bytes=0;
 for(const key of keys){const r=receipts[key],runtime=lessonRecordings[key];assert.equal(r.finalSpeed,1.1,key);assert.equal(r.playbackRate,1,key);assert.equal(r.speedApplied,true,key);assert.ok(r.durationSeconds>5&&r.durationSeconds<80,key);assert.equal(runtime.src,`audio/lessons/${key}.mp3`);assert.equal(runtime.durationSeconds,r.durationSeconds);assert.equal(runtime.playbackRate,1);const data=fs.readFileSync(new URL('../dist/'+r.src,import.meta.url));assert.equal(data.length,r.bytes,key);assert.equal(crypto.createHash('sha256').update(data).digest('hex'),r.sha256,key);bytes+=data.length;assert.ok(!JSON.stringify(r).includes('http'));}
 assert.ok(bytes<35*1024*1024,'Lesson media should remain lazy-loaded and compact');
});
