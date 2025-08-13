import React from 'react'
import Navbar from './components/Navbar/Navbar'
import SideBar from './components/SideBar/SideBar'
import Dashboard from './components/Dashboard/Dashboard'

function HomePage() {
  return (
    <div className='flex flex-col min-h-screen'>
      <div className='h-[64px]'>
        <Navbar />
      </div>

      <div className='flex flex-col md:flex-row w-full bg-stone-100 gap-4 px-2 flex-1'>
        <div className='flex flex-col w-full md:w-[280px]'>
          <SideBar />
        </div>
        <div className='flex-1'>
          <Dashboard />
        </div>
    
      </div>
    </div>
  )
}

export default HomePage


