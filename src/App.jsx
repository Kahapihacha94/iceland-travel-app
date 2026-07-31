import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import DayList from './pages/DayList'
import DayDetail from './pages/DayDetail'
import Hotels from './pages/Hotels'

export default function App() {
  return (
    <BrowserRouter>
      <div className="max-w-lg mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/days" element={<DayList />} />
          <Route path="/day/:id" element={<DayDetail />} />
          <Route path="/hotels" element={<Hotels />} />
        </Routes>
        <NavBar />
      </div>
    </BrowserRouter>
  )
}