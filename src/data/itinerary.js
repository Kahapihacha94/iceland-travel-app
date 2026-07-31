export const DAYS = [
  {
    id: 'day01', date: '2026-08-20', label: '8/20 (四)', title: '台北 → 阿姆斯特丹', emoji: '✈️',
    drivingInfo: null,
    activities: [
      { id:'a01-1', time:'11:10', name:'TPE → AMS', nameEn:'Taipei to Amsterdam', category:'transport', tourHour:'14h30m', note:null, mapUrl:null, optional:false, price:null }
    ],
    accommodation: null
  },
  {
    id: 'day02', date: '2026-08-21', label: '8/21 (五)', title: '抵達雷克雅維克', emoji: '🏙️',
    drivingInfo: null,
    activities: [
      { id:'a02-1', time:'14:10-15:25', name:'AMS → KEF', nameEn:'Amsterdam to Reykjavik', category:'transport', tourHour:'3h15m', note:null, mapUrl:null, optional:false, price:null },
      { id:'a02-2', time:'16:30', name:'取車', nameEn:'Lotus Car Rental', category:'practical', tourHour:null, businessHour:'05:00-01:00', note:null, mapUrl:'https://maps.app.goo.gl/x5PRQb88yWtxBwV86', optional:false, price:null },
      { id:'a02-3', time:null, name:'小豬超市採買', nameEn:'Bónus Supermarket', category:'practical', tourHour:null, businessHour:null, note:'開車3m走路9m；買當天晚餐兩天的午餐', mapUrl:'https://maps.app.goo.gl/2Yf7Arqw9r5ARvQt8', optional:false, price:null },
      { id:'a02-4', time:null, name:'回住宿煮飯', nameEn:'Cook at accommodation', category:'meal', tourHour:null, businessHour:null, note:null, mapUrl:null, optional:true, price:null },
      { id:'a02-5', time:null, name:'彩虹街', nameEn:'Skólavörðustígur Regnbogagatan', category:'sightseeing', tourHour:'30m-1h', businessHour:null, note:null, mapUrl:'https://maps.app.goo.gl/Y7SNUf1r2AafQ6c6A', optional:false, price:null },
      { id:'a02-6', time:null, name:'哈爾格林姆教堂', nameEn:'Hallgrimskirkja', category:'sightseeing', tourHour:null, businessHour:null, note:null, mapUrl:'https://maps.app.goo.gl/ycD6nefXhoBd29Dt7', optional:false, price:null }
    ],
    accommodation: { name:'Apartments Reykjavik', location:'Reykjavík', mapUrl:'https://maps.app.goo.gl/3N1inSYhvn18psgJ9' }
  },
  {
    id: 'day03', date: '2026-08-22', label: '8/22 (六)', title: '黃金圈一日遊', emoji: '⭕',
    drivingInfo: '248km / 3h37m',
    activities: [
      { id:'a03-1', time:'09:00-10:00', name:'前往辛格韋德利', nameEn:'Drive to Þingvellir', category:'transport', tourHour:null, note:null, mapUrl:'https://maps.app.goo.gl/RLHQCCR3z96SjxV76', optional:false, price:null },
      { id:'a03-2', time:'10:00-12:00', name:'辛格韋德利國家公園', nameEn:'Þingvellir National Park', category:'nature', tourHour:'2h', businessHour:'24h', note:'有廁所', mapUrl:'https://maps.app.goo.gl/RLHQCCR3z96SjxV76', optional:false, price:'停車費 1000kr' },
      { id:'a03-3', time:'12:00-13:00', name:'午餐', nameEn:'Lunch', category:'meal', tourHour:null, businessHour:null, note:'自行準備或餐廳', mapUrl:null, optional:false, price:null },
      { id:'a03-4', time:'13:00-13:30', name:'藍色秘境瀑布', nameEn:'Brúarfoss', category:'waterfall', tourHour:'30m-1h', businessHour:'24h', note:'無廁所', mapUrl:'https://maps.app.goo.gl/NTG3ZJmq5XMzbtZz9', optional:false, price:'停車費 750kr' },
      { id:'a03-5', time:'14:00-14:20', name:'史托克間歇噴泉', nameEn:'Strokkur Geyser', category:'nature', tourHour:'30m-1h', businessHour:'24h', note:'Kantina 休息站免費廁所，有加油站便利商店', mapUrl:'https://maps.app.goo.gl/fg1TmAaG1zzH8EPz5', optional:false, price:'停車費 1000kr' },
      { id:'a03-6', time:'15:00-16:00', name:'古佛斯瀑布', nameEn:'Gullfoss Falls', category:'waterfall', tourHour:'30m-1h', businessHour:'24h', note:'免費廁所，穿雨衣戴帽子', mapUrl:'https://maps.app.goo.gl/qh1ZfW9VBocdsoWa7', optional:false, price:'免停車費' },
      { id:'a03-7', time:null, name:'秘密溫泉', nameEn:'Secret Lagoon', category:'hotspring', tourHour:null, businessHour:null, note:null, mapUrl:null, optional:true, price:null },
      { id:'a03-8', time:'16:00-17:00', name:'火口湖', nameEn:'Kerið', category:'nature', tourHour:'30m-1h', businessHour:'24h', note:'沒有廁所，去附近 OB 加油站', mapUrl:'https://maps.app.goo.gl/tA2RYKQYhoh2ZVPa6', optional:false, price:'門票 700kr' },
      { id:'a03-9', time:'17:00-19:00', name:'開回住宿', nameEn:'Drive back', category:'transport', tourHour:'1h48m', note:null, mapUrl:null, optional:false, price:null },
      { id:'a03-10', time:'22:00', name:'文化之夜煙火', nameEn:'Culture Night Fireworks', category:'event', tourHour:null, note:null, mapUrl:null, optional:false, price:null }
    ],
    accommodation: { name:'Apartments Reykjavik', location:'Reykjavík', mapUrl:'https://maps.app.goo.gl/3N1inSYhvn18psgJ9' }
  },
  {
    id: 'day04', date: '2026-08-23', label: '8/23 (日)', title: '中央高地 Landmannalaugar', emoji: '🌈',
    drivingInfo: '326km / 5h26m',
    activities: [
      { id:'a04-1', time:'06:00-10:00', name:'前往中央高地', nameEn:'Drive to Highlands (F26/D208)', category:'transport', tourHour:null, note:'1號環島公路往東→F26往北→D208 North→F224', mapUrl:'https://maps.app.goo.gl/TArXbKbS4YjKwaW97', optional:false, price:'停車預定費 1500kr' },
      { id:'a04-2', time:'10:00-16:00', name:'Landmannalaugar 健行', nameEn:'Landmannalaugar Short Loop / Afternoon Hike', category:'hiking', tourHour:'5h', note:'Breenisteinsalda 彩虹山 8.2km；376m 爬升；建議穿防水裝備', mapUrl:null, optional:false, price:null },
      { id:'a04-3', time:'16:00-18:00', name:'抵達住宿', nameEn:'Arrive at accommodation', category:'transport', tourHour:null, note:'附近很少餐廳，建議自煮', mapUrl:null, optional:false, price:null }
    ],
    accommodation: { name:'Hotel Kanslarinn Hella', location:'Hella', mapUrl:'https://maps.app.goo.gl/96GQF8SCWpF7zZgo8' }
  },
  {
    id: 'day05', date: '2026-08-24', label: '8/24 (一)', title: '南海岸瀑布 & 黑沙灘', emoji: '🌊',
    drivingInfo: '121km / 1h54m',
    activities: [
      { id:'a05-1', time:null, name:'住宿早餐', nameEn:'Breakfast at hotel', category:'meal', tourHour:null, note:null, mapUrl:null, optional:false, price:null },
      { id:'a05-2', time:null, name:'塞里雅蘭瀑布 (水濂洞)', nameEn:'Seljalandsfoss', category:'waterfall', tourHour:'20m-30m', businessHour:'24h', note:'免費廁所', mapUrl:'https://maps.app.goo.gl/MBpD25E229uCcQjd7', optional:false, price:'停車費 1000kr' },
      { id:'a05-3', time:null, name:'斯科加爾瀑布', nameEn:'Skógafoss', category:'waterfall', tourHour:'30m-1h', note:'免費廁所', mapUrl:'https://maps.app.goo.gl/jf3of6rwkibrpHQg8', optional:false, price:'停車費 1000kr' },
      { id:'a05-4', time:null, name:'迪霍拉里燈塔', nameEn:'Dyrhólaey Lighthouse', category:'sightseeing', tourHour:'30m-1h', businessHour:'9:00-19:00', note:'無廁所；可看北極海鸚（候鳥築巢期，前往路段可能有限行措施）', mapUrl:'https://maps.app.goo.gl/cnknHi99amNgthh56', optional:false, price:'停車免費' },
      { id:'a05-5', time:null, name:'黑沙灘', nameEn:'Reynisfjara Black Sand Beach', category:'beach', tourHour:'30m-1h', note:'查退潮時間', mapUrl:'https://maps.app.goo.gl/bAgJxccRftvxKVcz6', optional:false, price:'停車免費' },
      { id:'a05-6', time:null, name:'超市補給', nameEn:'Grocery shopping', category:'practical', note:'買兩天份午餐及早餐，當日晚餐', mapUrl:null, optional:false, price:null }
    ],
    accommodation: { name:'Skammidalur Guesthouse', location:'Vík', mapUrl:'https://maps.app.goo.gl/jBLx5Vsok6JfBvYG7' }
  },
  {
    id: 'day06', date: '2026-08-25', label: '8/25 (二)', title: '峽谷 & 冰河湖', emoji: '🏔️',
    drivingInfo: '261km / 3h21m',
    activities: [
      { id:'a06-1', time:null, name:'羽毛峽谷', nameEn:'Fjaðrárgljúfur Canyon', category:'nature', tourHour:null, note:'與穆拉峽谷擇一', mapUrl:'https://maps.app.goo.gl/fusRpfbQTxhKWDVWA', optional:true, price:null },
      { id:'a06-2', time:null, name:'穆拉峽谷健行', nameEn:'Mulagljufur Canyon', category:'hiking', tourHour:'3h-4h', note:'停車場到健行步道30m；來回6.4km；沒廁所', mapUrl:'https://maps.app.goo.gl/bKx1tKFGdthc2Stv8', optional:true, price:'停車費 1086 ISK' },
      { id:'a06-3', time:null, name:'傑古沙龍冰河湖 & 鑽石冰沙灘', nameEn:'Jökulsárlón Glacier Lagoon & Diamond Beach', category:'nature', tourHour:'2h', note:'免費廁所；太累的話可隔天再去', mapUrl:'https://maps.app.goo.gl/jfTkcKRsX4GjQBtU6', optional:false, price:'停車費 1040 ISK' },
      { id:'a06-4', time:null, name:'晚餐', nameEn:'Dinner', category:'meal', note:null, mapUrl:null, optional:false, price:null }
    ],
    accommodation: { name:'Guesthouse Nypugardar', location:'Höfn', mapUrl:'https://maps.app.goo.gl/sLrWEpXDk9KGyrJF7' }
  },
  {
    id: 'day07', date: '2026-08-26', label: '8/26 (三)', title: '瓦特納冰川健行', emoji: '🧊',
    drivingInfo: '128km / 1h37m',
    activities: [
      { id:'a07-1', time:null, name:'住宿早餐', nameEn:'Breakfast at hotel', category:'meal', note:null, mapUrl:null, optional:false, price:null },
      { id:'a07-2', time:'08:00-09:00', name:'前往集合點', nameEn:'Glacier Adventures Meeting Point', category:'transport', tourHour:'30m', note:null, mapUrl:'https://maps.app.goo.gl/vxHwn6go8MEFKHzn8', optional:false, price:null },
      { id:'a07-3', time:'09:30-15:00', name:'Vatnajökull 冰川健行', nameEn:'Vatnajökull Glacier Walk', category:'activity', tourHour:'5h-6h', note:'請穿適當裝備', mapUrl:null, optional:false, price:null },
      { id:'a07-4', time:null, name:'傑古沙龍冰河湖 & 鑽石冰沙灘', nameEn:'Jökulsárlón Glacier Lagoon & Diamond Beach', category:'nature', tourHour:'2h', note:'免費廁所', mapUrl:'https://maps.app.goo.gl/jfTkcKRsX4GjQBtU6', optional:false, price:'停車費 1040 ISK' },
      { id:'a07-5', time:'晚餐', name:'龍蝦餐廳', nameEn:'Pakkhús Restaurant', category:'meal', note:'知名龍蝦', mapUrl:null, optional:false, price:null }
    ],
    accommodation: { name:'Milk Factory', location:'Höfn', mapUrl:'https://maps.app.goo.gl/ZHFk6SdzFMo2DKzM9' }
  },
  {
    id: 'day08', date: '2026-08-27', label: '8/27 (四)', title: '東峽灣之旅', emoji: '🏞️',
    drivingInfo: '306km / 4h30m',
    activities: [
      { id:'a08-1', time:null, name:'住宿早餐', nameEn:'Breakfast', category:'meal', note:null, mapUrl:null, optional:false, price:null },
      { id:'a08-2', time:null, name:'蝙蝠山', nameEn:'Stokksnes / Vestrahorn', category:'nature', tourHour:null, note:null, mapUrl:'https://maps.app.goo.gl/e8hCVW18pe8SfB338', optional:false, price:'入場費 900 ISK' },
      { id:'a08-3', time:null, name:'神山小鎮 Djupivogur', nameEn:'Djúpivogur', category:'sightseeing', tourHour:'1h30m', note:'中繼站', mapUrl:null, optional:false, price:null },
      { id:'a08-4', time:null, name:'多層瀑布', nameEn:'Klifbrekkufossar Waterfalls', category:'waterfall', tourHour:'30m', note:null, mapUrl:'https://maps.app.goo.gl/f9pxMkdvx1n1aTc57', optional:false, price:null },
      { id:'a08-5', time:null, name:'彩虹小鎮', nameEn:'Seyðisfjörður', category:'sightseeing', tourHour:'2h30m', note:null, mapUrl:null, optional:false, price:null },
      { id:'a08-6', time:null, name:'超市補給', nameEn:'Bonus Egilsstadir', category:'practical', note:null, mapUrl:'https://maps.app.goo.gl/TwJV8NiZjoDpYqme7', optional:false, price:null },
      { id:'a08-7', time:null, name:'看醜鳥', nameEn:'Borgarfjarðarhöfn Puffin Colony', category:'nature', note:'可查 webcam 確認', mapUrl:'https://maps.app.goo.gl/SVYB7iJmxKvADiiD6', optional:false, price:null }
    ],
    accommodation: { name:'Blabjorg Resort', location:'Gamla Frystihusid', mapUrl:'https://maps.app.goo.gl/dhn6yHnY2XRmrfyk7' }
  },
  {
    id: 'day09', date: '2026-08-28', label: '8/28 (五)', title: '北部火山地熱地帶', emoji: '🌋',
    drivingInfo: '337km / 4h35m',
    activities: [
      { id:'a09-1', time:null, name:'住宿早餐', nameEn:'Breakfast', category:'meal', note:null, mapUrl:null, optional:false, price:null },
      { id:'a09-2', time:null, name:'黛提瀑布', nameEn:'Dettifoss', category:'waterfall', tourHour:null, note:'歐洲最強瀑布', mapUrl:'https://maps.app.goo.gl/1WKvFiMqcrDpp49L6', optional:false, price:null },
      { id:'a09-3', time:null, name:'克拉夫拉火山', nameEn:'Krafla Volcano', category:'nature', tourHour:'1h', note:null, mapUrl:'https://maps.app.goo.gl/LMXkRCWyLjsGS4wj8', optional:false, price:null },
      { id:'a09-4', time:null, name:'地熱谷', nameEn:'Námafjall Hverir Geothermal Area', category:'nature', tourHour:'0.5h', note:null, mapUrl:'https://maps.app.goo.gl/cGmTQzr3da43LVN99', optional:false, price:null },
      { id:'a09-5', time:null, name:'惠爾火山口', nameEn:'Hverfjall Volcano Trail', category:'hiking', tourHour:'1.5h', note:null, mapUrl:'https://maps.app.goo.gl/C1QWFaDFyCfjuucq6', optional:false, price:null },
      { id:'a09-6', time:null, name:'黑色城堡', nameEn:'Dimmuborgir Lava Formations', category:'nature', tourHour:'1h', note:null, mapUrl:'https://maps.app.goo.gl/xXxsAHi5tomjJV7YA', optional:false, price:null }
    ],
    accommodation: { name:'Guesthouse Maddy', location:'Húsavík', mapUrl:'https://maps.app.goo.gl/ypzZNk3vyTuDydYV6' }
  },
  {
    id: 'day10', date: '2026-08-29', label: '8/29 (六)', title: '賞鯨 & 地熱海浴', emoji: '🐋',
    drivingInfo: null,
    activities: [
      { id:'a10-1', time:null, name:'賞鯨行程', nameEn:'Whale Watching Tour', category:'activity', tourHour:'3h', note:null, mapUrl:null, optional:false, price:null },
      { id:'a10-2', time:null, name:'地熱海浴', nameEn:'Geosea Geothermal Sea Baths', category:'hotspring', tourHour:null, note:'注意：這是泳池不是溫泉池', mapUrl:'https://maps.app.goo.gl/pmL6VwQ4c4LHHVzH6', optional:false, price:null }
    ],
    accommodation: { name:'Guesthouse Maddy', location:'Húsavík', mapUrl:'https://maps.app.goo.gl/ypzZNk3vyTuDydYV6' }
  },
  {
    id: 'day11', date: '2026-08-30', label: '8/30 (日)', title: '阿克雷里小城', emoji: '🏘️',
    drivingInfo: '81.7km / 1h13m',
    activities: [
      { id:'a11-1', time:null, name:'眾神瀑布', nameEn:'Goðafoss Waterfall', category:'waterfall', tourHour:null, note:null, mapUrl:'https://maps.app.goo.gl/gg2T7fBy5WCDqj2L7', optional:false, price:null },
      { id:'a11-2', time:null, name:'草皮屋博物館', nameEn:'Laufás Museum', category:'sightseeing', tourHour:null, note:null, mapUrl:'https://maps.app.goo.gl/2T2oZSH8U9juKqGg7', optional:true, price:null },
      { id:'a11-3', time:null, name:'阿克雷里購物大街', nameEn:'Hafnarstræti Shopping Street', category:'shopping', tourHour:null, note:null, mapUrl:'https://maps.app.goo.gl/nyj1Ej3DJ7w8hFmk7', optional:false, price:null },
      { id:'a11-4', time:null, name:'阿克雷里大教堂', nameEn:'Akureyri Church', category:'sightseeing', tourHour:null, note:null, mapUrl:'https://maps.app.goo.gl/2T2oZSH8U9juKqGg7', optional:false, price:null },
      { id:'a11-5', time:null, name:'森林溫泉', nameEn:'Forest Lagoon', category:'hotspring', tourHour:null, note:null, mapUrl:'https://maps.app.goo.gl/2redjvbudNnFxKXA6', optional:false, price:null }
    ],
    accommodation: { name:'New apartment Downtown Akureyri!', location:'Akureyri', mapUrl:'https://maps.app.goo.gl/y32RP5RT2X6KjrQB6' }
  },
  {
    id: 'day12', date: '2026-08-31', label: '8/31 (一)', title: '耍廢日 🛋️', emoji: '☕',
    drivingInfo: '86.3km / 1h12m',
    activities: [
      { id:'a12-1', time:null, name:'咖啡廳', nameEn:'Gísli Eiríkur Helgi Kaffihús Bakkabrædra', category:'meal', tourHour:null, note:null, mapUrl:'https://maps.app.goo.gl/3TQQFnz2QG2oerih9', optional:false, price:null },
      { id:'a12-2', time:null, name:'探險小島', nameEn:'Hrísey Island', category:'sightseeing', tourHour:null, note:null, mapUrl:'https://maps.app.goo.gl/JMEosbWMh46miKkQ6', optional:true, price:null },
      { id:'a12-3', time:null, name:'埃亞峽灣', nameEn:'Eyjafjörður Fjord', category:'sightseeing', tourHour:null, note:'隧道出口可以拍照', mapUrl:'https://maps.app.goo.gl/kH4T1FBNJdKBtunY8', optional:false, price:null }
    ],
    accommodation: { name:'New apartment Downtown Akureyri!', location:'Akureyri', mapUrl:'https://maps.app.goo.gl/y32RP5RT2X6KjrQB6' }
  },
  {
    id: 'day13', date: '2026-09-01', label: '9/1 (二)', title: '西部冰島長途段', emoji: '🛣️',
    drivingInfo: '419km / 5h40m',
    activities: [
      { id:'a13-1', time:null, name:'草屋博物館', nameEn:'Glaumbær Turf Farm & Museum', category:'sightseeing', tourHour:null, note:null, mapUrl:'https://maps.app.goo.gl/4RrdbwciPKjApBgm7', optional:false, price:null },
      { id:'a13-2', time:null, name:'鯨魚教堂', nameEn:'Blönduóskirkja', category:'sightseeing', tourHour:null, note:null, mapUrl:'https://maps.app.goo.gl/WUBncEXgmrH61gr27', optional:true, price:null },
      { id:'a13-3', time:null, name:'蟻丘火山觀景台', nameEn:'Vatnsdalshólar View Point', category:'nature', tourHour:null, note:null, mapUrl:'https://maps.app.goo.gl/LN4iXkS6oPHd577K6', optional:true, price:null },
      { id:'a13-4', time:null, name:'巨人峽谷', nameEn:'Kolugljúfur Canyon', category:'nature', tourHour:null, note:null, mapUrl:'https://maps.app.goo.gl/6XBCTM2HUVvDgopk6', optional:false, price:null },
      { id:'a13-5', time:'18:45', name:'餐廳晚餐', nameEn:'Sjávarpakkhúsið Restaurant', category:'meal', tourHour:null, note:'已預訂 18:45', mapUrl:'https://maps.app.goo.gl/ewpxanDDBcby9D3t7', optional:false, price:null }
    ],
    accommodation: { name:'Kirkjufell Guesthouse', location:'Grundarfjörður', mapUrl:'https://maps.app.goo.gl/ha6wKBgyNpmccxWw8' }
  },
  {
    id: 'day14', date: '2026-09-02', label: '9/2 (三)', title: '斯奈菲爾半島', emoji: '🗻',
    drivingInfo: null,
    activities: [
      { id:'a14-1', time:null, name:'草帽山', nameEn:'Kirkjufell Mountain', category:'nature', tourHour:null, note:null, mapUrl:'https://maps.app.goo.gl/h5MhkHti3mqYfEP6A', optional:false, price:null },
      { id:'a14-2', time:null, name:'視力教堂', nameEn:'Ingjaldshóll Church', category:'sightseeing', tourHour:'10-20m', note:null, mapUrl:'https://maps.app.goo.gl/QmNeVK5qcf54ND2r7', optional:false, price:null },
      { id:'a14-3', time:null, name:'黑沙灘', nameEn:'Djúpalónssandur Black Beach', category:'beach', tourHour:'30m', note:null, mapUrl:'https://maps.app.goo.gl/b2i3AuraTovepMzr5', optional:false, price:null },
      { id:'a14-4', time:null, name:'斯奈菲爾火山國家公園', nameEn:'Snæfellsjökull National Park', category:'nature', tourHour:null, note:'火山洞 Vatnshellir 導覽需先預約', mapUrl:'https://maps.app.goo.gl/DCJkdSL3ZERSeYeE7', optional:false, price:null },
      { id:'a14-5', time:null, name:'石巨人', nameEn:'Monument to the Bard of Snæfellsás', category:'sightseeing', tourHour:'10-20m', note:null, mapUrl:'https://maps.app.goo.gl/AGqpeFXUrZ7gLoC57', optional:false, price:null },
      { id:'a14-6', time:null, name:'黑教堂', nameEn:'Búðakirkja Church', category:'sightseeing', tourHour:'10-20m', note:null, mapUrl:'https://maps.app.goo.gl/Gk3miJKNyCQEnuqX6', optional:false, price:null },
      { id:'a14-7', time:null, name:'海豹沙灘', nameEn:'Ytri Tunga Seal Beach', category:'nature', tourHour:'30m', note:null, mapUrl:'https://maps.app.goo.gl/EjJgt43R4wptJ6Jk6', optional:false, price:null }
    ],
    accommodation: { name:'Kirkjufell Guesthouse', location:'Grundarfjörður', mapUrl:'https://maps.app.goo.gl/ha6wKBgyNpmccxWw8' }
  },
  {
    id: 'day15', date: '2026-09-03', label: '9/3 (四)', title: '返回雷克雅維克', emoji: '🏁',
    drivingInfo: null,
    activities: [
      { id:'a15-1', time:null, name:'最後採買', nameEn:'Final shopping', category:'practical', note:null, mapUrl:null, optional:false, price:null },
      { id:'a15-2', time:'20:00', name:'還車', nameEn:'Return rental car', category:'practical', note:null, mapUrl:null, optional:false, price:null }
    ],
    accommodation: null
  },
  {
    id: 'day16', date: '2026-09-04', label: '9/4 (五)', title: '返回台灣', emoji: '🏠',
    drivingInfo: null,
    activities: [
      { id:'a16-1', time:'00:55-06:30', name:'KEF → FRA', nameEn:'Reykjavik to Frankfurt', category:'transport', tourHour:null, note:null, mapUrl:null, optional:false, price:null },
      { id:'a16-2', time:'10:55-翌日06:10', name:'FRA → TPE', nameEn:'Frankfurt to Taipei', category:'transport', tourHour:null, note:null, mapUrl:null, optional:false, price:null }
    ],
    accommodation: null
  }
];

export const TRIP_START = '2026-08-20';
export const TRIP_END = '2026-09-04';
