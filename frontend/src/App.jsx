import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

import Challenge01 from './pages/Challenge01'
import Challenge02 from './pages/Challenge02'
import Challenge03 from './pages/Challenge03'
import Challenge04 from './pages/Challenge04'
import Challenge05 from './pages/Challenge05'
import Challenge06 from './pages/Challenge06'
import Challenge07 from './pages/Challenge07'
import Challenge08 from './pages/Challenge08'
import Challenge09 from './pages/Challenge09'
import Challenge10 from './pages/Challenge10'

export default function App() {
  return (
    <div className="min-h-screen bg-base-100">
      <Navbar />
      <main className="p-6 max-w-5xl mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/challenge/01" element={<Challenge01 />} />
          <Route path="/challenge/02" element={<Challenge02 />} />
          <Route path="/challenge/03" element={<Challenge03 />} />
          <Route path="/challenge/04" element={<Challenge04 />} />
          <Route path="/challenge/05" element={<Challenge05 />} />
          <Route path="/challenge/06" element={<Challenge06 />} />
          <Route path="/challenge/07" element={<Challenge07 />} />
          <Route path="/challenge/08" element={<Challenge08 />} />
          <Route path="/challenge/09" element={<Challenge09 />} />
          <Route path="/challenge/10" element={<Challenge10 />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}
