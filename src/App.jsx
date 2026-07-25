import React from 'react'
import Sidebar from './components/Sidebar'
import { Routes, Route } from 'react-router-dom'
import Service from './pages/Service'
import Portfolio from './pages/Portfolio/Portfolio'
import Contact from './pages/Contact'
import Home from './pages/Home'

const App = () => {
  return (
    <div className='bg-[#060f0b] min-h-screen'>
      <div className='flex w-full'>
        <Sidebar />
        <div className='w-[70%] ml-[max(5vw,25px)] my-6 text-black text-base'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/services' element={<Service />} />
            <Route path='/portfolio' element={<Portfolio />} />
            <Route path='/contact' element={<Contact />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App