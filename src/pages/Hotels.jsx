import { ACCOMMODATIONS } from '../data/accommodations'
import MapButton from '../components/MapButton'

export default function Hotels() {
  const totalISK = ACCOMMODATIONS.reduce((s, a) => s + a.totalPrice, 0)
  return (
    <div className="min-h-screen bg-slate-900 pb-24">
      <div className="px-4 pt-5 pb-3">
        <h1 className="text-xl font-bold text-white">🏨 住宿資訊</h1>
        <p className="text-xs text-slate-400 mt-0.5">總費用：{totalISK.toLocaleString()} ISK</p>
      </div>
      <div className="px-4 space-y-3">
        {ACCOMMODATIONS.map(acc => (
          <div key={acc.id} className="rounded-xl bg-slate-800 border border-indigo-800 p-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <p className="text-xs text-slate-400">{acc.checkInDate.slice(5)} - {acc.checkOutDate.slice(5)}  ({acc.nights}晴)</p>
                <h3 className="text-sm font-semibold text-indigo-300 mt-0.5">{acc.name}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{acc.location} • {acc.type}</p>
                <div className="flex gap-3 mt-1 text-xs text-slate-400">
                  <span>↗️ {acc.checkIn}</span>
                  <span>↘️ {acc.checkOut}</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {acc.amenities.map(a => (
                    <span key={a} className="text-xs bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded">{a}</span>
                  ))}
                  {acc.breakfast && <span className="text-xs bg-green-900 text-green-300 px-1.5 py-0.5 rounded">含早餐</span>}
                </div>
                {acc.note && <p className="text-xs text-amber-400 mt-1">{acc.note}</p>}
              </div>
              <div className="flex flex-col items-end gap-2 ml-3">
                <p className="text-sm font-bold text-white">{acc.totalPrice.toLocaleString()}</p>
                <p className="text-xs text-slate-400">ISK</p>
                <MapButton url={acc.mapUrl} label="地圖" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}