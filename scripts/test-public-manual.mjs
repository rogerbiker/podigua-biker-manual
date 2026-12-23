import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { publicDays, rideTotals, tripPoem, day1PublishedQuote } from '../src/data/publicManualData.js';
import { dailyVideos, members } from '../src/data/tripData.js';
const expected=[[120,2370],[86,1725],[104,2735],[98,1278],[82,2068],[122,1381],[124,284],[0,0]];
assert.deepEqual(publicDays.map(d=>[d.distanceKm,d.elevationM]), expected);
assert.equal(rideTotals.plannedKm,736);assert.equal(rideTotals.plannedElevationM,11841);
assert.equal(rideTotals.actualKm,747.92);assert.equal(rideTotals.actualElevationM,12298);
assert.equal(publicDays[6].route.endPoint,'鵝鑾鼻燈塔（完騎終點）');
const ids=['Y-Wzr0-Mt-M','6jlrhyEhALA','5cyUVcV0DuQ','t5dZzx28_1Q','5BDE9K95_WQ','K9dmRLJQHSw','fmhFEYx0Zg4'];
assert.deepEqual(dailyVideos.slice(0,7).map(v=>v.youtubeUrl.split('/').at(-1)),ids);
assert.equal(dailyVideos[1].googlePhotosUrl,'https://photos.app.goo.gl/UAzYEdXUHgujz3N7A');
const txt=readFileSync('public/llms.txt','utf8'),story=readFileSync('src/data/day1PublishedStory.txt','utf8');
for(let i=1;i<=8;i++)assert(txt.includes(`### Day ${i}｜`));for(const id of ids)assert(txt.includes(id));for(const m of members)assert(txt.includes(m.name)&&txt.includes(m.teamRole));for(const line of tripPoem)assert(txt.includes(line));assert(txt.includes('130 公里')&&txt.includes('行前計畫：736 km')&&txt.includes('747.92 km')&&txt.includes('Day 1 完整公開圖文手記'));
// Explicitly refuse known internal config/credential field labels, not user content.
assert(!/adminToken|localStorage|VITE_FIREBASE_|apiKey\s*[:=]|biker_admin_password|gemini-reflection/.test(txt));
assert(story.replace(/\s/g,'').includes(day1PublishedQuote.replace(/。$/,'；').replace(/\s/g,'')) || story.replace(/\s/g,'').includes(day1PublishedQuote.replace(/。$/,'').replace(/\s/g,'')));
assert.equal(readFileSync('dist/llms.txt','utf8'),txt);
console.log('PASS: 8 day headings, 7 verified original YouTube IDs, day 2 photo preserved, plan/actual totals, members, poem, full published story, no admin data.');
