import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', label: '今日', icon: '🌤️' },
  { to: '/days', label: '行程', icon: '📅' },
  { to: '/hotels', label: '住宿', icon: '🏨' },
  { to: '/tips', label: '小持', icon: '💡' },
  { to: '/resources', label: '連結', icon: '🔗' },
]

export default function NavBar() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-700 flex"
         style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      {tabs.map(t => (
        <NavLink key={t.to} to={t.to} end={t.to === '/'}
          className={({ isActive }) =>
            "flex-1 flex flex-col items-center py-2 transition-colors " +
            (isActive ? "text-cyan-400" : "text-slate-400 hover:text-slate-200")
          }>
          <span className="text-lg">{t.icon}</span>
          <span className="text-[10px] mt-0.5">{t.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}