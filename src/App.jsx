import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Favourites from './pages/Favourites'
import NotFound from './pages/NotFound'
import CountryPage from './pages/CountryPage'
import './styles/App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/favourites" element={<Favourites />} />
      <Route path="/country/:code" element={<CountryPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App