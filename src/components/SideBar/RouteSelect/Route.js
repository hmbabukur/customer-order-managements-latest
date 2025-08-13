import React from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import ChevronIcon from '../Icon/ChevronIcon'

function Route({Icon, title, selected, onClick, chevron, hideChevron, variant}) {
  return (
    <div> 
        <button
          className={`flex items-center justify-between gap-2 py-2 text-small border-b border-black w-full
            ${selected ? "bg-blue-900 text-white" : ""}
            ${variant === 'command' ? 'bg-stone-100 text-black hover:bg-stone-200 border-none shadow-none mb-2 p-2' : ''}`}
          onClick={onClick}
        >
            <div className='flex gap-2'>
                {Icon && <Icon className="size-5"/>}
                <p className='text-sm'>{title}</p>
            </div>


            {!hideChevron && (
              chevron === 'up' ? (
                <ChevronUp className="size-4" />
              ) : chevron === 'down' ? (
                <ChevronDown className="size-4" />
              ) : (
                <ChevronIcon className="size-4" />
              )
            )}
        </button>
    </div>
  )
}

export default Route
