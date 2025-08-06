import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router'
import { useNavigate } from 'react-router'
import Define from './define'
import { useState } from 'react'

const Home = () => {
  const [input, setInput] = useState('')
  const navigate = useNavigate()

  const handleSearch = () => {
    if (input.trim() !== '') {
      navigate(`/define?word=${encodeURIComponent(input.trim())}`)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="max-w-lg mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-7xl elegant-display text-gray-800 mb-6 leading-tight">
            Word Link
          </h1>
          <div className="w-40 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full shadow-sm"></div>
        </div>

        {/* Search Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-10 border border-white/20">
          <div className="relative group">
            <input
              className="w-full px-8 py-6 text-xl border-2 border-gray-200 rounded-2xl focus:border-blue-400 focus:outline-none transition-all duration-300 pr-36 bg-white/90 backdrop-blur-sm shadow-inner"
              type="text"
              placeholder="Enter a word"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button
              className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-8 py-4 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
              onClick={handleSearch}
            >
              Explore
            </button>
          </div>

          
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm elegant-serif">
            Powered by Google Gemini AI • Interactive word exploration
          </p>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/define' element={<Define />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
