import React from 'react'
import About from '../components/About/About'
import LocationMap from '../components/LocationMap/LocationMap'
import Headmaster from '../components/Headmaster/Headmaster'
import Hero from '../shared/Header/Hero'

function Home() {
  return (
    <div>
      <Hero></Hero>
      <About></About>
      {/* <Headmaster></Headmaster> */}
      <LocationMap></LocationMap>
      
    </div>
  )
}

export default Home
