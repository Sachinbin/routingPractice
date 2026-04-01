import React from 'react'
import Navbar from '../components/Navbar'
import { Route, Routes } from 'react-router'
import Main from '../page/MainPage'

const AppRoutes = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Main/>}/>
      </Routes>
    </div>
  )
}

export default AppRoutes
