import React from 'react'
import SideBar from '../screens/SideBar'
import Dashboard from '../screens/Dashboard'
import { useContext } from 'react'
import { TheamStore } from '../context/MyContext'

const MainPage = () => {
  let{sideBar}=useContext(TheamStore)
  return (

    <div className='flex'>
      {sideBar ?"":<SideBar/>}
      <div className='flex-1'>
         <Dashboard/>
      </div>
    </div>
  )
}

export default MainPage
