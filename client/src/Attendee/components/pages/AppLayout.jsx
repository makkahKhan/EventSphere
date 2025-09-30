import React from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'
import { Outlet } from 'react-router-dom'; 
const AppLayout = ({logoutUser}) => {
  return (
    <>
      <Navbar logoutUser={logoutUser}/>
      <Outlet/>
      <Footer/>
    </>
  )
}

export default AppLayout
