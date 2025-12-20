import React, { useEffect, useState } from 'react'
import Header from '../shared/Header/Header'
import { Outlet } from 'react-router'
import Footer from '../shared/Footer/Footer'
import Loading from '../components/Loading/Loading'

function RootLayout() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <Loading />
  }

  return (
    <div>
      <header>
        <Header />
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  )
}

export default RootLayout
