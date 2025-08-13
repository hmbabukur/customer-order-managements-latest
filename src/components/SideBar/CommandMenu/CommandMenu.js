import { Command } from 'cmdk'
import React, {useEffect} from 'react'
import Route from '../RouteSelect/Route'
import {Tag} from 'lucide-react'

function CommandMenu({open, setOpen}) {

   useEffect(() => {
    const down = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
 
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  return (
    <Command.Dialog 
      open={open} 
      onOpenChange={setOpen} 
      label="Global Command Menu"
      className='fixed inset-0 bg-transparent backdrop-blur-sm   z-50'

      onClick={() => setOpen(false)}
    >
      <div onClick={(e) => e.stopPropagation()}
        className='bg-white rounded-lg shadow-xl border border-stone-300
        overflow-hidden w-full max-w-xl mx-auto mt-12 p-3'
        >
        <Command.Input 
        placeholder='Search'
        className='relative border-b border-stone-300 w-full p-2 focus:outline-none mb-2'
        />
      <Command.List>
        <Command.Empty>No results found.</Command.Empty>

        <Command.Group>
          <Command.Item><Route Icon={Tag} title="Product Management" selected={false} variant="command" hideChevron={true}/></Command.Item>
          <Command.Separator />
        </Command.Group>
      </Command.List>
      </div>
    </Command.Dialog>
  ) 
}
export default CommandMenu