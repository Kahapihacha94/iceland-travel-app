import { useState } from 'react'
import { useStore } from '../store/useStore'
import MapButton from './MapButton'

const ICONS = {
  transport: '🚗', sightseeing: '📸', nature: '🌿',
  waterfall: '💧', hiking: '🥾', activity: '⛏️',
  hotspring: '♨️', beach: '🏖️', meal: '🍽️',
  practical: '🛒', shopping: '🛍️', event: '🎆', default: '📍'
}

export default function ActivityCard({ activity }) {
  const [expanded, setExpanded] = useState(false)
  const { toggleActivity, isCompleted } = useStore()
  const done = isCompleted(activity.id)
  const icon = ICONS[activity.category] || ICONS.default

  return (
    <div
      className={"rounded-xl mb-2 border bg-slate-800 transition-all " + (done ? "opacity-50 border-slate-700" : (activity.optional ? "border-dashed border-slate-600" : "border-slate-700"))}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-start gap-3 p-3">
        <button
          className={"flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors " + (done ? "bg-cyan-500 border-cyan-500" : "border-slate-500 hover:border-cyan-400")}
          onClick={(e) => { e.stopPropagation(); toggleActivity(activity.id) }}
        >
          {done && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-base">{icon}</span>
            <span className={"font-medium text-sm " + (done ? "line-through text-slate-400" : "text-white")}>{activity.name}</span>
            {activity.optional && <span className="text-xs text-slate-400 bg-slate-700 px-1 rounded">可選</span>}
          </div>
          {activity.nameEn && <p className="text-xs text-slate-400 mt-0.5">{activity.nameEn}</p>}
          <div className="flex flex-wrap gap-2 mt-1 items-center">
            {activity.time && <span className="text-xs text-cyan-400 font-mono">{activity.time}</span>}
            {activity.tourHour && <span className="text-xs text-slate-400">⏱ {activity.tourHour}</span>}
            {activity.price && <span className="text-xs text-amber-400">💰 {activity.price}</span>}
            <MapButton url={activity.mapUrl} />
          </div>
        </div>
        <svg className={"w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5 transition-transform " + (expanded ? "rotate-180" : "")} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      {expanded && (activity.note || activity.businessHour) && (
        <div className="px-4 pb-3 border-t border-slate-700 text-xs text-slate-300 space-y-1 pt-2">
          {activity.businessHour && <p>🕐 營業時間：{activity.businessHour}</p>}
          {activity.note && <p>📌 {activity.note}</p>}
        </div>
      )}
    </div>
  )
}