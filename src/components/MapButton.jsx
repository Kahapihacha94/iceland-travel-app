export default function MapButton({ url, label = '開啟地圖' }) {
  if (!url) return null
  return (
    <a href={url} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-xs bg-cyan-600 hover:bg-cyan-500 text-white px-2 py-1 rounded-full transition-colors"
      onClick={(e) => e.stopPropagation()}>
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
      </svg>
      {label}
    </a>
  )
}