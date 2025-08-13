import React from 'react'
import Logo from './Logo'
import SideContent  from './SideContent'


function Navbar() {
  return (
    <div className='flex w-full p-2 items-center justify-between text-sm font-bold bg-white shadow-md fixed h-16 top-0 left-0 right-0 z-50'>
        
        <div className='flex-1 flex justify-center md:justify-start'>
          <Logo />
        </div>
        <div className='hidden md:flex'>
          <SideContent />
        </div>
    </div>
  )
}

export default Navbar
