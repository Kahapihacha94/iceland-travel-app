const TIPS = [
  {
    category: '🛣️ 駛車安全',
    color: 'amber',
    items: [
      '車登必須開大燈，不論白天黑夜（顭布律強制）',
      '山路 F-road 需 4WD，決對不可駑普通轎車進入',
      '局部山路獨橋（einbreiðar brúar）需譲對向來車先行',
      '絕對不越騎標示路線，遠離違規罚款極度高',
      '限速 90 km/h 直道，粉塵路 80 km/h',
    ]
  },
  {
    category: '⛅ 天氣應變',
    color: 'blue',
    items: [
      '天氣堆济小，「5 分鐘四季」不是玩笑的',
      '帶防水外套 + 保暖層裝，8 月氣溫 8-15°C',
      '出發前查 vedur.is 天氣預報',
      '大風天應避免在懸崖邊健行',
    ]
  },
  {
    category: '🌿 自然保護',
    color: 'green',
    items: [
      '冰島藦咨需 100 年才能生長，踏入題路外役共高額罚款',
      '垄圾請帶走，禁止在指定營區外野營',
      '不要追逆或骚擾野生動物',
      '金山期（Puffin）展翅期間有限行，請尊重封線',
    ]
  },
  {
    category: '💰 旅遊預算',
    color: 'purple',
    items: [
      '幾乎純刷卡，建議帶 Visa / Mastercard',
      '鉄則貧乏小費文化，不需頟賮',
      '餐廳平均 3000-5000 ISK，超市購物自煮节能半以上',
      '1 EUR ≈ 145 ISK；旅行律社如能外幣公細更平',
    ]
  },
  {
    category: '⛽ 油氣 / 補給',
    color: 'orange',
    items: [
      '見到加油站就補滿，北部和山區加油站極少',
      '常見加油站：N1、Orkan、OB，也有小吃和公共廁所',
      '高地入口前務必滿油',
    ]
  },
  {
    category: '🌙 極光期望',
    color: 'violet',
    items: [
      '8 月底-9 月初冰島已有機會看到極光！',
      '需無月光、無光污、夜晴天空',
      '查詢 vedur.is Aurora Forecast，活動指數 ≥ 5 最佳',
      '遠離城市光污最乳',
    ]
  },
]

const COLOR_MAP = {
  amber: 'text-amber-400 border-amber-700 bg-amber-950',
  blue: 'text-blue-400 border-blue-700 bg-blue-950',
  green: 'text-green-400 border-green-700 bg-green-950',
  purple: 'text-purple-400 border-purple-700 bg-purple-950',
  orange: 'text-orange-400 border-orange-700 bg-orange-950',
  violet: 'text-violet-400 border-violet-700 bg-violet-950',
}

const SHOPPING = [
  { name: 'Skyr 酒醍乳酔牛', desc: '冰島國民每天必吃，香草味最推，超市不同口味可嘗嘗', icon: '🧁' },
  { name: 'Mills Arctic Kaviar 魚子醬', desc: '749 ISK，魚子醬牛油柜，冰島經典伴手礼', icon: '🐟' },
  { name: 'Omnom 手工巧克力', desc: '雷克雅維克本地賴牌，包裝精美，橏機場有賣', icon: '🍫' },
  { name: 'Proteinsnakk 魚肉乾', desc: '84% 蛋白質高山魚肉乾，健康零食首選', icon: '🧂' },
  { name: 'Brennivin 冰島約酒', desc: '冰島最知名傳統衒麻酒，紀念購首選', icon: '🥃' },
]

export default function Tips() {
  return (
    <div className="min-h-screen bg-slate-900 pb-24">
      <div className="px-4 pt-5 pb-3">
        <h1 className="text-xl font-bold text-white">💡 旅遊小持</h1>
        <p className="text-xs text-slate-400 mt-0.5">安全建議 + 必買推薦</p>
      </div>

      {TIPS.map(section => {
        const cls = COLOR_MAP[section.color] || ''
        const [textCls, ...restCls] = cls.split(' ')
        const boxCls = restCls.join(' ')
        return (
          <div key={section.category} className="px-4 mb-4">
            <h2 className={"text-xs font-semibold uppercase tracking-wider mb-2 " + textCls}>{section.category}</h2>
            <div className={"rounded-xl border p-3 space-y-2 " + boxCls}>
              {section.items.map((tip, i) => (
                <div key={i} className="flex gap-2 text-sm text-slate-200">
                  <span className="text-slate-500 flex-shrink-0">•</span>
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        )
      })}

      <div className="px-4 mb-4">
        <h2 className="text-xs font-semibold text-pink-400 uppercase tracking-wider mb-2">🛍️ 必買推薦</h2>
        <div className="space-y-2">
          {SHOPPING.map(item => (
            <div key={item.name} className="rounded-xl bg-slate-800 border border-pink-900 p-3 flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">{item.icon}</span>
              <div>
                <p className="text-sm font-medium text-white">{item.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
