import { useState } from "react";
import { publicDays as tripDays, rideTotals } from "../data/publicManualData";
import DayCard from "../components/DayCard";

export default function TripOverview({ selectedDayId }) {
  // Store expanded state for each day
  const [expandedDays, setExpandedDays] = useState({});
  const [prevSelectedDayId, setPrevSelectedDayId] = useState(null);

  // Sync prop changes to state during render (officially recommended React pattern)
  if (selectedDayId !== prevSelectedDayId) {
    setPrevSelectedDayId(selectedDayId);
    if (selectedDayId) {
      setExpandedDays((prev) => ({
        ...prev,
        [selectedDayId]: true,
      }));
    } else {
      // Clear expanded days when returning to overview list mode
      setExpandedDays({});
    }
  }

  // Expand all / Collapse all helper
  const handleToggleAll = (expand) => {
    const newState = {};
    tripDays.forEach((day) => {
      newState[day.day] = expand;
    });
    setExpandedDays(newState);
  };

  // Toggle single day card
  const handleToggleDay = (dayNum) => {
    setExpandedDays((prev) => ({
      ...prev,
      [dayNum]: !prev[dayNum],
    }));
  };

  return (
    <div className="fade-in max-w-4xl mx-auto px-4 py-6 pb-24 md:pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center space-x-2">
            <span className="w-1.5 h-6 bg-biker-navy rounded-full"></span>
            <span>每日行程明細</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 font-medium">
            點擊每日卡片展開行程、導航、住宿與原版影片。卡片里程與爬升皆為行前計畫。
          </p>
        </div>

        {/* Global toggles */}
        <div className="flex space-x-2">
          <button
            onClick={() => handleToggleAll(true)}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-2 px-3 rounded-lg transition-colors"
          >
            展開全部
          </button>
          <button
            onClick={() => handleToggleAll(false)}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-2 px-3 rounded-lg transition-colors"
          >
            收合全部
          </button>
        </div>
      </div>



      <aside className="mb-5 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700">
        <p><strong>行前計畫：</strong>{rideTotals.plannedKm} km／爬升 {rideTotals.plannedElevationM.toLocaleString("en-US")} m</p>
        <p><strong>實際完騎（證書）：</strong>{rideTotals.actualKm.toFixed(2)} km／爬升 {rideTotals.actualElevationM.toLocaleString("en-US")} m</p>
        <p className="text-xs mt-2 text-slate-500">每日實騎數據尚未逐日校核，故不將每日計畫數字當作實騎；Day 8 為返家日。</p>
      </aside>
      {/* Trip Days Cards Stack */}
      <div className="space-y-4">
        {tripDays.map((dayData) => (
          <DayCard
            key={dayData.day}
            dayData={dayData}
            isExpanded={!!expandedDays[dayData.day]}
            onToggle={() => handleToggleDay(dayData.day)}
          />
        ))}
      </div>
    </div>
  );
}
