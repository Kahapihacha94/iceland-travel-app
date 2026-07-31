import { Link } from 'react-router-dom'
import { DAYS } from '../data/itinerary'
import { ACCOMMODATIONS } from '../data/accommodations'
import ActivityCard from '../components/ActivityCard'
import AccommodationCard from '../components/AccommodationCard'

const TRIP_START = new Date('2026-08-20T00:00:00')
const TRIP_END   = new Date('2026-09-04T23:59:59')

function getDaysUntil(target) {
  const now = new Date()
  const diff = target - now
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

function Countdown() {
  const daysLeft = getDaysUntil(TRIP_START)
  const hours = Math.floor((TRIP_START - new Date()) / (1000 * 60 * 60)) % 24
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-center">
      <div className="mb-6">
        <div className="text-6xl mb-3">🧊</div>
        <h1 className="text-2xl font-bold text-white mb-1">冰島旅遊 2026</h1>
        <p className="text-slate-400 text-sm">8/20 出發 — 9/4 返台</p>
      </div>
      <div className="bg-gradient-to-br from-cyan-900 to-slate-800 border border-cyan-700 rounded-2xl p-6 w-full max-w-xs">
        <p className="text-slate-300 text-sm mb-2">跟出發還有</p>
        <div className="flex justify-center gap-4">
          <div className="text-center">
            <div className="text-5xl font-bold text-cyan-300 tabular-nums">{String(daysLeft).padStart(2,'0')}</div>
            <div className="text-xs text-slate-400 mt-1">天</div>
          </div>
          {daysLeft <= 7 && (
            <div className="text-center">
              <div className="text-5xl font-bold text-cyan-300 tabular-nums">{String(hours).padStart(2,'0')}</div>
              <div className="text-xs text-slate-400 mt-1">小時</div>
            </div>
          )}
        </div>
        {daysLeft <= 3 && (
          <p className="text-amber-300 text-xs mt-3 animate-pulse">快出發嘛！🏴️</p>
        )}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 w-full max-w-xs">
        <Link to="/days" className="bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-xl p-4 text-center">
          <div className="text-2xl mb-1">📅</div>
          <div className="text-xs text-slate-300">查看行程</div>
        </Link>
        <Link to="/hotels" className="bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-xl p-4 text-center">
          <div className="text-2xl mb-1">🏨</div>
          <div className="text-xs text-slate-300">住宿資訊</div>
        </Link>
        <Link to="/tips" className="bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-xl p-4 text-center">
          <div className="text-2xl mb-1">💡</div>
          <div className="text-xs text-slate-300">旅遊小持</div>
        </Link>
        <Link to="/resources" className="bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-xl p-4 text-center">
          <div className="text-2xl mb-1">🔗</div>
          <div className="text-xs text-slate-300">實用連結</div>
        </Link>
      </div>
    </div>
  )
}

function TripOver() {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 text-center">
      <span className="text-6xl mb-4">🏠</span>
      <h1 className="text-xl font-bold text-white mb-2">旅程已結束</h1>
      <p className="text-slate-400 text-sm mb-6">希望記憶美好！</p>
      <Link to="/days" className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-full text-sm font-medium">
        回顧全程行程
      </Link>
    </div>
  )
}

export default function Home() {
  const now = new Date()
  if (now < TRIP_START) return <Countdown />
  if (now > TRIP_END)   return <TripOver />

  const today = now.toISOString().slice(0, 10)
  const day = DAYS.find(d => d.date === today)
  const acc = ACCOMMODATIONS.find(a => a.checkInDate <= today && today < a.checkOutDate)

  if (!day) return <Countdown />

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
        {acc ? <AccommodationCard acc={acc} /> : day.accommodation ? (
          <div className="rounded-xl bg-slate-800 border border-indigo-800 p-3 mt-3">
            <div className="flex items-center gap-2">
              <span>🏨</span>
              <span className="text-sm text-indigo-300">{day.accommodation.name}</span>
              {day.accommodation.mapUrl && (
                <button onClick={() => window.open(day.accommodation.mapUrl, '_blank')} className="text-xs text-cyan-400 ml-auto">地圖</button>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
