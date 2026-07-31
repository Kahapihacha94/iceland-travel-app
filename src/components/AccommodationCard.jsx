import MapButton from './MapButton'

export default function AccommodationCard({ acc }) {
  if (!acc) return null
  return (
    <div className="rounded-xl bg-slate-800 border border-indigo-800 p-3 mt-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-base">🏨</span>
            <span className="text-sm font-semibold text-indigo-300">{acc.name}</span>
          </div>
          {acc.location && <p className="text-xs text-slate-400 mt-0.5">{acc.location}</p>}
          <div className="flex gap-3 mt-1 text-xs text-slate-400">
            {acc.checkIn && <span>入住 {acc.checkIn}</span>}
            {acc.checkOut && <span>退房 {acc.checkOut}</span>}
          </div>
          {acc.amenities && (
            <div className="flex flex-wrap gap-1 mt-1">
              {acc.amenities.map(a => (
                <span key={a} className="text-xs bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded">{a}</span>
              ))}
              {acc.breakfast && <span className="text-xs bg-green-900 text-green-300 px-1.5 py-0.5 rounded">含早餐</span>}
            </div>
          )}
          {acc.note && <p className="text-xs text-amber-400 mt-1">{acc.note}</p>}
        </div>
        <MapButton url={acc.mapUrl} label="地址" />
      </div>
    </div>
  )
}