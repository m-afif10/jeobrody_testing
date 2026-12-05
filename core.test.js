'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const Core=require('../core.js');
const bank=require('../questions.json');
const checked=[];
function test(name,fn){fn();checked.push(name);console.log('PASS',name)}
test('Question bank has 36 categories and 444 questions',()=>{assert.equal(bank.categories.length,36);assert.equal(Core.validate(bank).count,444);assert.deepEqual(Core.validate(bank).errors,[])});
test('Every category has balanced difficulties and unique IDs',()=>{const ids=bank.categories.flatMap(c=>c.questions.map(q=>q.id));assert.equal(new Set(ids).size,ids.length);for(const c of bank.categories){assert.equal(c.questions.length%3,0);for(const tier of Core.tiers)assert.equal(c.questions.filter(q=>q.points===tier).length,c.questions.length/3)}});
test('Random selection prefers unseen questions and falls back when exhausted',()=>{for(const c of bank.categories){const first=Core.choose(c,2,[],true);const seen=first.map(q=>q.id);const next=Core.choose(c,2,seen,true);assert.equal(next.length,6);assert(next.every(q=>!seen.includes(q.id)));const last=Core.choose(c,2,c.questions.map(q=>q.id),true);assert.equal(last.length,6);assert.equal(new Set(last.map(q=>q.id)).size,6)}});
test('Closest-number comparison handles ties and blanks',()=>{assert.deepEqual(Core.closest(['99','101',''],100),[0,1]);assert.deepEqual(Core.closest(['','',''],100),[]);assert.deepEqual(Core.closest(['0','-3','12'],-2),[1])});
test('Numeric parsing handles thousands and billion',()=>{assert.equal(Core.numeric({answer:{en:'40,075 km'}}),40075);assert.equal(Core.numeric({answer:{en:'150 billion meters'}}),150e9);assert.equal(Core.numeric({answer:{en:'Mars'}}),null)});
test('Preferences normalize bad values and missing data',()=>{const p=Core.prefs({width:-99,glow:222,style:'bad',colors:['wrong'],values:[600,400,200],mode:'bad',defaultTimer:23});assert.equal(p.width,125);assert.equal(p.glow,100);assert.equal(p.style,Core.defaults.style);assert.deepEqual(p.values,[200,400,600]);assert.equal(p.colors[0],Core.colors[0]);assert.equal(p.defaultTimer,30);assert.equal(Core.prefs(null).mode,'classic')});
test('Validation rejects malformed or duplicate IDs and invalid media',()=>{assert(Core.validate({categories:[null]}).errors.length);const c=Core.clone(bank.categories[0]);c.questions.push(Core.clone(c.questions[0]));assert(Core.validate({categories:[c]}).errors.length);assert(!Core.safeMedia('javascript:alert(1)','image'));assert(!Core.safeMedia('assets/../password','image'));assert(Core.safeMedia('assets/images/test.jpg','image'))});
test('Embedded files decode to valid media signatures',()=>{let images=0,audio=0;for(const q of bank.categories.flatMap(c=>c.questions)){if(q.media?.startsWith('data:image/svg+xml;base64,')){const x=Buffer.from(q.media.split(',')[1],'base64').toString();assert(x.includes('<svg'));assert(x.includes('</svg>'));images++}else if(q.media?.startsWith('data:audio/wav;base64,')){const x=Buffer.from(q.media.split(',')[1],'base64');assert.equal(x.subarray(0,4).toString(),'RIFF');assert.equal(x.subarray(8,12).toString(),'WAVE');audio++}}assert.equal(images,54);assert.equal(audio,12)});
test('Rank sorting handles negative scores and ties',()=>{assert.deepEqual(Core.ranks([{score:-20},{score:100},{score:100}]).map(x=>x.i),[1,2,0])});
console.log('TOTAL',checked.length,'passed');
