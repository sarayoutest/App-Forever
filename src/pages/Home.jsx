import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import NewsLetter from '../components/NewsLetter'
import BestSeller from '../components/BestSeller'
import OurPolicy from '../components/OurPolicy'

function Home() {
  return (
    <>
    <Hero/>
    <LatestCollection/>
    <BestSeller/>
    <OurPolicy/>
    <NewsLetter/>
    </>
  )
}

export default Home