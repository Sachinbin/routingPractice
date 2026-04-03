import React from 'react'
import Navbar from '../components/Navbar'
import Dashboard from "../components/Dashboard"
import { Route, Routes } from 'react-router'
import Analytics from '../screens/Analytics'
import Ecommerce from '../screens/E-commerce'
import Crypto from '../screens/Crypto'
import Tasks from '../screens/Task'
import Profile from '../screens/Profile'
import Calendar from '../screens/Calendar'
import Auth from '../screens/Auth'
import Invoice from '../screens/Invoice'


const AppRoutes = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Dashboard/>}>
        <Route path='analytics' element={<Analytics/>}/>
        <Route path='ecommerce' element={<Ecommerce/>}/>
        <Route path='crypto' element={<Crypto/>}/>
        <Route path='profile' element={<Profile/>}/>
          <Route path='invoice' element={<Invoice/>}/>
        <Route path='task' element={<Tasks/>}/>
        <Route path='calendar' element={<Calendar/>}/>
        <Route path='auth' element={<Auth/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default AppRoutes
