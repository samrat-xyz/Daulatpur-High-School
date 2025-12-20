import React from 'react'
import Header from '../shared/Header/Header'
import { Outlet } from 'react-router'
import Footer from '../shared/Footer/Footer'

function RootLayout() {
  return (
    <div>
      <header>
        <Header></Header>
      </header>
      <main>
        <Outlet></Outlet>
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  )
}

export default RootLayout
