const RESOURCES = [
  {
    category: '🌡️ 天氣 / 道路',
    items: [
      { name: '冰島氣象局 Vedur.is', desc: '出發前一定要查天氣！', url: 'https://en.vedur.is/', icon: '🌧️' },
      { name: '道路狀況 Road.is', desc: '查詢道路封閉、積雪、F-road 開放狀態', url: 'https://www.road.is/travel-info/road-conditions-map/', icon: '🛣️' },
      { name: 'SafeTravel.is 安全旅遊', desc: '登記行蹤計劃，賭風雪紧急務必用', url: 'https://safetravel.is/', icon: '🧭' },
    ]
  },
  {
    category: '🚗 停車',
    items: [
      { name: 'Parka 停車 App', desc: 'Iceland 登記停車位用，8/23 Landmannalaugar 停車位請事先預約！', url: 'https://parka.is/parking/landmannalaugar/', icon: '🅿️' },
    ]
  },
  {
    category: '🏔️ 中央高地 Landmannalaugar',
    items: [
      { name: '如何前往指南', desc: 'Anywhere We Roam 詳細路線介紹', url: 'https://anywhereweroam.com/how-to-get-to-landmannalaugar/', icon: '🗺️' },
      { name: '1日健行完整指南', desc: 'Epic Iceland 健行地圖 + 路線說明', url: 'https://epiciceland.net/landmannalaugar-1-day-hike-guide/#Landmannalaugar_hiking_map', icon: '🥾' },
      { name: '健行地圖 PDF', desc: '全區健行路線地圖，建議進區前先下載', url: 'https://epiciceland.net/wp-content/uploads/2020/10/Map-Landmannalaugar-hiking-trails2.pdf', icon: '📄' },
      { name: 'Brennisteinsalda 彩虹山路線', desc: 'Medium 詳細游記，8.2km，376m 爬升', url: 'https://medium.com/dailychieh/brennisteinsalda-hike-in-landmannalaugar-iceland-3ad73e293085', icon: '🏞️' },
      { name: '地給山車 Tour', desc: '如果不確定道路狀況可考慮地給山車', url: 'https://guidetoiceland.is/book-holiday-trips/landmannalaugar-super-jeep-tour?adults=1&children=0&dateFrom=2026-08-26', icon: '🛵' },
    ]
  },
  {
    category: '📱 好用 App',
    items: [
      { name: '112 Iceland', desc: '緊急求救 App，建議出發前安裝', url: 'https://safetravel.is/112-iceland-app', icon: '🚨' },
      { name: 'AllTrails', desc: '健行地圖 App，下載免費 7 天試用', url: 'https://www.alltrails.com/', icon: '🚶' },
      { name: 'Aurora Forecast', desc: '極光預報，8月底-9月初已有機會看到', url: 'https://en.vedur.is/weather/forecasts/aurora/', icon: '🌀' },
    ]
  }
]

export default function Resources() {
  return (
    <div className="min-h-screen bg-slate-900 pb-24">
      <div className="px-4 pt-5 pb-3">
        <h1 className="text-xl font-bold text-white">🔗 實用連結</h1>
        <p className="text-xs text-slate-400 mt-0.5">旅遊工具 & 參考資料</p>
      </div>
      {RESOURCES.map(section => (
        <div key={section.category} className="px-4 mb-5">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{section.category}</h2>
          <div className="space-y-2">
            {section.items.map(item => (
              <button
                key={item.name}
                onClick={() => window.open(item.url, '_blank', 'noopener,noreferrer')}
                className="w-full text-left rounded-xl bg-slate-800 border border-slate-700 p-3 hover:border-slate-500 active:bg-slate-700 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white">{item.name}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                  </div>
                  <svg className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}