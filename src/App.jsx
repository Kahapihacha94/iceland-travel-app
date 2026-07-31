import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import DayList from './pages/DayList'
import DayDetail from './pages/DayDetail'
import Hotels from './pages/Hotels'
import Tips from './pages/Tips'
import Resources from './pages/Resources'

export default function App() {
  return (
    <BrowserRouter>
      <div className="max-w-lg mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/days" element={<DayList />} />
          <Route path="/day/:id" element={<DayDetail />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/resources" element={<Resources />} />
        </Routes>
        <NavBar />
      </div>
    </BrowserRouter>
  )
}