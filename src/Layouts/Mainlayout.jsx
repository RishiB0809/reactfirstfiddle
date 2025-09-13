import React from 'react'
import Header from '../componant/Header'
import Footer from '../componant/Footer'
import { Outlet } from 'react-router-dom'

function Mainlayout() {
  return (
    <>
      <Header />
      <Outlet />
      {/* child routing/ child component */}
      <Footer />
    </>
  )
}

export default Mainlayout