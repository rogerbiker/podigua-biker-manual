import { dailyVideos } from '../data/tripData';
import { day1PublishedQuote } from '../data/publicManualData';

// Approved original film sources, intentionally independent of editable media uploads.
export default function DailyFilm({ day }) {
  const film = dailyVideos.find(item => item.day === day);
  if (!film?.youtubeEmbedUrl && !film?.googlePhotosUrl) return null;
  return <section className="bg-white rounded-xl p-4 border border-slate-100 mb-4" aria-label={`Day ${day} 原版影片`}>
    <h4 className="font-bold text-sm text-slate-800 mb-2">Day {day}｜原版行程影片</h4>
    {film.youtubeEmbedUrl && <div className="aspect-video bg-slate-100 rounded-lg overflow-hidden w-full">
      <iframe title={`剖地瓜 Day ${day} 原版影片`} loading="lazy" className="w-full h-full block" src={film.youtubeEmbedUrl} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
    </div>}
    <div className="mt-3 flex flex-wrap gap-2">
      {film.youtubeUrl && <a href={film.youtubeUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-biker-navy px-3 py-2 text-white font-bold text-xs">YouTube 原版</a>}
      {film.googlePhotosUrl && <a href={film.googlePhotosUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-biker-navy font-bold text-xs">Google 相簿原片</a>}
      {day === 1 && <a href="/downloads/Day1_從富貴角到礁溪_圖文手記正式母稿.pdf" target="_blank" rel="noopener noreferrer" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-biker-navy font-bold text-xs">閱讀 Day 1 手記 PDF</a>}
    </div>
    {day === 1 && <blockquote className="mt-3 border-l-4 border-amber-300 pl-3 font-serif font-semibold text-slate-700 leading-relaxed">{day1PublishedQuote}<cite className="block text-xs font-sans font-normal text-slate-500 mt-1">Day 1 公開圖文手記・結語摘錄</cite></blockquote>}
    <p className="text-xs text-slate-500 mt-2 leading-relaxed">保留原始公開版本。若嵌入播放器受限，可直接開啟 YouTube 原版或相簿。</p>
  </section>;
}
