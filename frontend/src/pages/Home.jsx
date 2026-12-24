import { Bot, LogOut, PlugZap, Plus, Workflow } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../features/auth.js'
import { setUserData } from '@/redux/userSlice'

function Home() {
  const [logoutLoading,setLogoutLoading] = useState(false);
  const {userData} = useSelector(state=>state.user);
  const dispatch = useDispatch();
  const handleLogout = async (e)=> {
      try {
        setLogoutLoading(true);
        await logout();

        dispatch(setUserData(null));

      } catch (error) {
        console.log("Logout error:", error);
      } finally {
        setLogoutLoading(false);
      }
  }
  const itemClass =
    'rounded-lg px-2.5 py-2 text-zinc-100 cursor-pointer ' +
    'focus:bg-white focus:text-zinc-900 ' +
    'data-[highlighted]:bg-zinc-400 data-[highlighted]:text-zinc-900'

  return (
    <div className='relative flex h-dvh flex-col overflow-hidden 
    bg-radial-[at_50%_20%] from-zinc-800 via-slate-950 to-black 
    text-white'>
      <div className='relative z-10 min-h-0 flex-1 flex-col' >
        <header className='z-30 flex h-16 shrink-0 items-center justify-between px-4 sm:px-6'>
          <Link to={'/'} className='flex items-center gap-2.5'>
            <span className='grid size-8 place-items-center rounded-lg bg-white text-zinc-900'><Workflow size={17} /></span>
            <span className='text-sm font-medium tracking-tight'>Automate</span>
          </Link>

          <div className='flex items-center gap-2.5'>
            <DropdownMenu>
              <DropdownMenuTrigger
                className='bg-slate-800 text-zinc-300 transition-all duration-200
                  active:bg-white active:text-zinc-900 active:shadow-[0_0_18px_4px_rgba(255,255,255,0.55)]
                  data-popup-open:bg-white data-popup-open:text-zinc-900 data-popup-open:shadow-[0_0_18px_4px_rgba(255,255,255,0.55)]
                  data-[state=open]:bg-white data-[state=open]:text-zinc-900 data-[state=open]:shadow-[0_0_18px_4px_rgba(255,255,255,0.55)] 
                  hover:bg-zinc-800 hover:shadow-[0_0_14px_2px_rgba(255,255,255,0.55)]'
                render={<Button variant="ghost" />}
              >
                <Workflow />
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className='w-48 rounded-2xl border border-white/10 bg-zinc-900 p-1.5 text-zinc-100 shadow-2xl shadow-black/50 ring-0'
              >
                <DropdownMenuItem className={itemClass}>
                  <Link to={'/agents'} className='flex flex-1 items-center gap-2.5'>
                   <Bot /> Agents</Link> 
                </DropdownMenuItem>

                <DropdownMenuSeparator className={'bg-zinc-600'}/>

                <DropdownMenuItem className={itemClass}>
                  <Link to={'/agents/new'} className='flex flex-1 items-center gap-2.5'>
                  
                      <Plus /> Create New Agent
                  
                  </Link> 
                </DropdownMenuItem>

                <DropdownMenuSeparator className={'bg-zinc-600'}/>

                <DropdownMenuItem className={itemClass}>
                  <Link to={'/integration'} className='flex flex-1 items-center gap-2.5'> 
                    <PlugZap /> Integration
                  </Link> 
                </DropdownMenuItem>
                
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger  aria-label='Open profile menu'
                  className='flex size-9 items-center justify-center hover:shadow-[0_0_14px_2px_rgba(255,255,255,0.55)]
                  overflow-hidden rounded-xl border border-white/10
                   bg-white/5'>
                <img src={userData.profilePicture} className='size-full object-cover'/>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className='w-64 rounded-2xl border border-white/10 bg-zinc-900 p-1.5 text-zinc-100 shadow-2xl shadow-black/50 ring-0'
              >

                <div className='flex items-center gap-3 px-3 py-3'>
                  <div className='min-w-0 flex-1'>
                    <p className='truncate text-white'>{userData?.name || "User"}</p>
                    <p className='truncate text-xs text-zinc-500'>{userData?.email || "Email"}</p>
                  </div>
                </div>

                <DropdownMenuSeparator className={'bg-zinc-600'}/>

                <DropdownMenuItem onClick={(e) =>{
                    handleLogout()
                  } 
                } className={'cursor-pointer gap-2.5 rounded-xl py-2.5 text-red-400 focus:bg-red-500/10 focus:text-red-500'}>
                  <LogOut size={'16'}/> 
                  {logoutLoading ? "Logging out..." : "Logout"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
      </div>
    </div>
  )
}

export default Home