import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { publicDays, rideTotals, tripIntro, tripPoem, sourceSite, manualEdition } from '../src/data/publicManualData.js';
import { members, dailyVideos, globalReminders } from '../src/data/tripData.js';
import { certificates } from '../src/data/certificateData.js';
import { reviewVideos2025 } from '../src/data/reviewData.js';
const pdf = 'public/downloads/Day1_從富貴角到礁溪_圖文手記正式母稿.pdf';
const sourceSha = createHash('sha256').update(readFileSync(pdf)).digest('hex');
if (sourceSha !== 'afc6a9e97d899284d6e40a9beef10cb514e4164be61d849820b05aca31d12643') throw new Error('公開手記 PDF 已更新；請重新從正式 PDF 匯出純文字並核對 SHA。');
const story = readFileSync('src/data/day1PublishedStory.txt','utf8').trim().replace(/\f/g, '\n\n');
const fmt = n => n.toLocaleString('en-US');
const lines = ['# 熟齡剖地瓜壯騎｜2026 公開閱讀文字版', `來源網站：${sourceSite}/`, `版本：${manualEdition}（由現站公開靜態內容於建置時自動產生）`, '活動：2026/5/27–6/3，八天七夜（七天騎乘，Day 8 返家）。', '', '## 計畫與實際完騎', `行前計畫：${fmt(rideTotals.plannedKm)} km／總爬升 ${fmt(rideTotals.plannedElevationM)} m。`, `實際完騎（${rideTotals.source}）：${rideTotals.actualKm.toFixed(2)} km／總爬升 ${fmt(rideTotals.actualElevationM)} m。`, '每日行程數字為行前計畫；尚無逐日核定的實騎數據。Day 1 手記中的近 130 km／近 2,000 m 是原文紀錄，不是計畫里程或證書全程數據。', '', '## 年度前言', ...tripIntro, '', '## 七言絕句', ...tripPoem, '', '## 每日行程（公開路線、餐宿、影片與手記）'];
for(const day of publicDays){const {route,day: n}=day;const film=dailyVideos.find(v=>v.day===n);
 lines.push('', `### Day ${n}｜${day.date}｜${day.highlight}`, `出發：${route.startPoint}；終點：${route.endPoint}`, day.distanceKm?`行前計畫：${day.distanceKm} km／爬升 ${fmt(day.elevationM)} m。`:'非騎乘日｜返家。', `計畫路線節點：${route.keySegments.join(' → ')}`, `行程規劃：${route.routeNotes}`);
 if(day.routeUrl)lines.push(`路線導航：${day.routeUrl}`);
 for(const [label,item] of [['午餐',day.lunch],['住宿',day.lodging],['晚餐',day.dinner]])if(item){lines.push(`${label}：${item.name}`);if(item.address)lines.push(`  地址：${item.address}`);if(item.url)lines.push(`  地圖：${item.url}`);if(item.rooms)lines.push(`  房型：${item.rooms}`);if(item.cost)lines.push(`  原站費用欄：${typeof item.cost==='number'?fmt(item.cost)+' 元':item.cost}`);if(item.depositPaid)lines.push(`  原站已付訂金欄：${fmt(item.depositPaid)} 元`);if(item.note)lines.push(`  原行程備註：${item.note}`);}
 if(day.reminders?.length)lines.push(`行前提醒：${day.reminders.join('；')}`);if(day.otherNotes)lines.push(day.otherNotes);
 if(film?.youtubeUrl)lines.push(`YouTube 原版影片：${film.youtubeUrl}`);if(film?.googlePhotosUrl)lines.push(`Google 相簿原片：${film.googlePhotosUrl}`);
 if(n===1)lines.push(`正式圖文手記 PDF：${sourceSite}/${pdf.replace(/^public\//,'')}`, '下方另附完整公開 PDF 文字。原版 YouTube 清單（Day1–7）：https://www.youtube.com/playlist?list=PLAlhqI23KtsE');else if(n<=7)lines.push('完整圖文手記：目前網站尚無已公開的獨立完整手記；不補造。');
}
lines.push('', '## 成員與角色（網站公開介紹）');for(const m of members){lines.push(`- ${m.name}｜${m.socialTitle}｜${m.teamRole}`, `  ${m.description}`, ...(m.cyclingStartYear?[`  騎乘始於 ${m.cyclingStartYear}；參與年份 ${m.podiguaYears?.join('、')||'待補'}${m.experienceCount?`；剖地瓜經驗 ${m.experienceCount} 次`:''}。`]:[]));}
lines.push('', '## 2026 完騎證書公開摘要');for(const c of certificates)lines.push(`- ${c.name}（${c.role}）：${c.highlight}`, `  感言：${c.reflection}`);
lines.push('', '## 行前提醒（原站歷史資料）');for(const r of globalReminders)lines.push(`- ${r.title}：${r.content}`);
lines.push('', '## 2025 歷史回顧（與 2026 不混用）');for(const v of reviewVideos2025)lines.push(`- ${v.title}：${v.note}；${sourceSite}${v.videoUrl}`);
lines.push('', '## Day 1 完整公開圖文手記（由正式出版 PDF 擷取）', `PDF SHA-256：${sourceSha}`, `PDF：${sourceSite}/${pdf.replace(/^public\//,'')}`, story, '', '## 內容邊界', '此文件僅納入既有公開編輯內容、路線與原版影像入口。個人互動、使用者新增感想、管理及資料修改功能留在原網站，不複製資料庫、權限或任何憑證。', `原站：${sourceSite}/`);
mkdirSync('public',{recursive:true});writeFileSync('public/llms.txt',lines.join('\n')+'\n',{encoding:'utf8'});console.log(`Public text exported: ${lines.length} records, ${publicDays.length} days.`);
