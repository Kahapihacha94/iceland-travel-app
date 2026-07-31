import { Link } from 'react-router-dom'
import { DAYS } from '../data/itinerary'
import { useStore } from '../store/useStore'

export default function DayList() {
  const { status } = useStore()

  function getProgress(day) {
    const total = day.activities.length
    const done = day.activities.filter(a => status[a.id]).length
    return { total, done, pct: total > 0 ? Math.round((done / total) * 100) : 0 }
  }

  const today = new Date().toISOString().slice(0, 10)

  return (
    <div className="min-h-screen bg-slate-900 pb-24">
      <div className="px-4 pt-5 pb-3">
        <h1 className="text-xl font-bold text-white">📅 全程行程</h1>
        <p className="text-xs text-slate-400 mt-0.5">冰島環島 2026/8/20 - 9/4</p>
      </div>
      <div className="px-4 space-y-2">
        {DAYS.map(day => {
          const prog = getProgress(day)
          const isToday = day.date === today
          const isPast = day.date < today
          return (
            <Link key={day.id} to={"/day/" + day.id}
              className={"block rounded-xl p-3 border transition-all " +
                (isToday ? "border-cyan-500 bg-cyan-950" :
                 isPast ? "border-slate-700 bg-slate-800 opacity-60" :
                 "border-slate-700 bg-slate-800 hover:border-slate-600")}>
              <div className="flex items-center gap-3">
                <span className="text-2xl">{day.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">{day.title}</span>
                    {isToday && <span className="text-xs bg-cyan-500 text-white px-1.5 py-0.5 rounded-full">今天</span>}
                  </div>
                  <p className="text-xs text-slate-400">{day.label}</p>
                  {day.drivingInfo && <p className="text-xs text-amber-400 mt-0.5">🚗 {day.drivingInfo}</p>}
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs text-slate-400">{prog.done}/{prog.total}</p>
                  <div className="w-12 h-1.5 bg-slate-700 rounded-full mt-1">
                    <div className="h-full bg-cyan-500 rounded-full" style={{ width: prog.pct + '%' }}></div>
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}