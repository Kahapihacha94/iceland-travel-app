import { Link } from 'react-router-dom'
import { DAYS } from '../data/itinerary'
import { ACCOMMODATIONS } from '../data/accommodations'
import ActivityCard from '../components/ActivityCard'
import AccommodationCard from '../components/AccommodationCard'

export default function Home() {
  const today = new Date().toISOString().slice(0, 10)
  const day = DAYS.find(d => d.date === today)
  const acc = ACCOMMODATIONS.find(a => a.checkInDate <= today && today < a.checkOutDate)

  if (!day) {
    const isBefore = today < '2026-08-20'
    const isAfter = today > '2026-09-04'
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 text-center">
        <span className="text-6xl mb-4">{isBefore ? '✅' : '🏠'}</span>
        <h1 className="text-xl font-bold text-white mb-2">冰島旅遊 2026</h1>
        <p className="text-slate-400 text-sm mb-6">
          {isBefore ? '行程還沒開始，8/20 出發呢！' : '旅程已結束，希望記憶美好！'}
        </p>
        <Link to="/days" className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-full text-sm font-medium">
          查看全程行程
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900 pb-24">
      <div className="bg-gradient-to-b from-slate-800 to-slate-900 px-4 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{day.emoji}</span>
          <div>
            <h1 className="text-lg font-bold text-white">{day.title}</h1>
            <p className="text-sm text-slate-400">{day.label}</p>
          </div>
        </div>
        {day.drivingInfo && (
          <div className="mt-3 text-xs text-amber-400 bg-amber-950 border border-amber-800 rounded-lg px-3 py-2 inline-flex items-center gap-1">
            🚗 駛車路程：{day.drivingInfo}
          </div>
        )}
      </div>
      <div className="px-4 pt-3">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">今日行程</h2>
        {day.activities.map(act => (
          <ActivityCard key={act.id} activity={act} />
        ))}
        {acc ? (
          <AccommodationCard acc={acc} />
        ) : day.accommodation ? (
          <div className="rounded-xl bg-slate-800 border border-indigo-800 p-3 mt-3">
            <div className="flex items-center gap-2">
              <span>🏨</span>
              <span className="text-sm text-indigo-300">{day.accommodation.name}</span>
              {day.accommodation.mapUrl && (
                <a href={day.accommodation.mapUrl} target="_blank" rel="noopener noreferrer"
                   className="text-xs text-cyan-400 ml-auto">
                  地圖
                </a>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}