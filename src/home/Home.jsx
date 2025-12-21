import React from 'react'
import About from '../components/About/About'
import LocationMap from '../components/LocationMap/LocationMap'
import Headmaster from '../components/Headmaster/Headmaster'

function Home() {
  return (
    <div>
      <About></About>
      {/* <Headmaster></Headmaster> */}
      <LocationMap></LocationMap>
      
    </div>
  )
}

export default Home
