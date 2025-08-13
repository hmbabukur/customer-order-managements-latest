import React, {useState} from 'react'
import CommandMenu from '../SideBar/CommandMenu/CommandMenu'

function Dashboard() {
    const [open, setOpen] = useState(false)
  return (
    <div className='flex flex-col gap-4 md:justify-center items-center h-[90vh]'>
      <div className='flex flex-row items-center'>
                <p>Webshop:</p>
                <input type='search' className='p-1 rounded focus:outline-none' placeholder='https://peugeotnigeria.....' />
                <button type='submit' className='bg-red-800 text-white px-2 py-1 rounded-lg ml-2'>Copy Link</button>
            </div>
            <div className='flex flex-col items-center px-20'>
                <h1 className='text-blue-600 text-lg font-bold'>Search for a product</h1>
                <input type='text' className='p-2 rounded-full border border-gray-300 my-2 sm:px-12 md:px-24 lg:px-48 focus:outline-none' placeholder='Enter a product name' 
                onFocus={() => setOpen(true)}
                />
                <button type='search' className='bg-red-800 text-white px-2 py-1 rounded-lg mt-2'>Search</button>
            </div>
            <div className='mt-32 text-center'>
                <p><span className='uppercase text-sky-500'>cicod</span> is a product of <span className='text-sky-500'>Crown Interactive. </span>&copy; 2025</p>
            </div>
            <CommandMenu open={open} setOpen={setOpen} />
    </div>
  )
}

export default Dashboard
