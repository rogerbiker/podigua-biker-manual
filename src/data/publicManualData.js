import { tripDays } from './tripData.js';
import { dailyRoutes } from './dailyRoutes.js';

export const manualEdition = '2026-12-23｜v1';
export const sourceSite = 'https://podigua-biker-manual.vercel.app';
export const rideTotals = Object.freeze({
  plannedKm: tripDays.reduce((sum, day) => sum + day.distanceKm, 0),
  plannedElevationM: tripDays.reduce((sum, day) => sum + day.elevationM, 0),
  actualKm: 747.92,
  actualElevationM: 12298,
  source: '2026 團隊完騎證書（實騎成果）',
});
export const tripIntro = [
  '2026 年，剖地瓜壯騎團隊再度啟程，從台灣極北的富貴角燈塔出發，展開七天壯騎挑戰，最終抵達鵝鑾鼻燈塔。這趟旅程不只是一次單車路線的完成，更是一段由信任、節奏、互助與歡笑共同編織而成的團隊記憶。',
  `七天之中，隊友們一路穿越北台灣山海、中央山脈周邊、日月潭、阿里山、南迴與恆春半島，依完騎證書實際完成總距離 ${rideTotals.actualKm.toFixed(2)} 公里、總爬升 ${rideTotals.actualElevationM.toLocaleString('en-US')} 公尺的挑戰。面對長距離騎乘、連續爬升、天候變化與體力考驗，全隊以彼此支持、互相照應的方式，一站一站往南推進。`,
  '本次行程由 CP Volvo 擔任團長與專案發起人，山神 Evan 安排行程並專業領騎，莊茂昌提供支援車與後勤維修支援；其他隊友也分別在攝影紀錄、康樂互動、音樂陪伴與團隊照應中各司其職。正因為每一位成員都發揮團隊精神，這趟壯騎才能快快樂樂出門，平平安安回家。',
  '2026 剖地瓜 2 圓滿成功之後，團長已經啟動 2027 剖地瓜 3 的規劃與報名，日期暫定為 2027/5/26～6/2，名額七位。這代表剖地瓜不只是一次挑戰，而是一段正在延續的團隊傳統。',
];
export const tripPoem = ['北角揚風啟遠征，','七日穿山踏海行。','南燈一照同心路，','剖瓜再續壯騎情。'];
const dayHighlights = [null,'北角啟程・巴拉卡與北宜','蘭陽入山・泰雅部落','思源越嶺・武嶺高峰','清境下山・溪谷與溫泉','塔塔加・隙頂茶園','阿婆彎・山區南行','恆春半島・南燈完騎','整裝返家・非騎乘日'];
export const day1PublishedQuote = "有計畫，但不執著於計畫；有目標，但更重視安全。";
export const publicDays = tripDays.map(day => ({
  ...day,
  route: dailyRoutes.find(route => route.day === day.day),
  highlight: dayHighlights[day.day],
}));
