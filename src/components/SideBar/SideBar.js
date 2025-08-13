import React from 'react'
import RouteSelect from './RouteSelect/RouteSelect'

function SideBar() {
  return (
    <>
    <div className='w-full md:w-[280px] p-4 mt-1 rounded-lg bg-blue-950 text-white 
                    md:h-[90vh] md:fixed md:overflow-y-scroll'>
      <RouteSelect />
    </div>
    </>

  )
}

export default SideBar
