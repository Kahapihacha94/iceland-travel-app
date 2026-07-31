import { useParams, useNavigate } from 'react-router-dom'
import { DAYS } from '../data/itinerary'
import { ACCOMMODATIONS } from '../data/accommodations'
import ActivityCard from '../components/ActivityCard'
import AccommodationCard from '../components/AccommodationCard'

export default function DayDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const day = DAYS.find(d => d.id === id)

  if (!day) return (
    <div className="p-4 text-slate-400 text-center mt-20">
      <p>找不到該天行程</p>
    </div>
  )

  const acc = ACCOMMODATIONS.find(a => a.checkInDate <= day.date && day.date < a.checkOutDate)

  return (
    <div className="min-h-screen bg-slate-900 pb-24">
      <div className="sticky top-0 bg-slate-900 border-b border-slate-700 z-10">
        <div className="flex items-center gap-3 px-4 py-3">
          <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-white p-1">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xl">{day.emoji}</span>
              <h1 className="text-base font-bold text-white">{day.title}</h1>
            </div>
            <p className="text-xs text-slate-400">{day.label}</p>
          </div>
        </div>
        {day.drivingInfo && (
          <div className="px-4 pb-2 text-xs text-amber-400 flex items-center gap-1">
            <span>🚗 駟車路程：</span>
            <span>{day.drivingInfo}</span>
          </div>
        )}
      </div>

      <div className="p-4">
        {day.activities.map(act => (
          <ActivityCard key={act.id} activity={act} />
        ))}
        {acc && <AccommodationCard acc={acc} />}
        {day.accommodation && !acc && (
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
        )}
      </div>
    </div>
  )
}
