import React from 'react'
import Header from '../../../components/Header'
import Navbar from '../../../components/Navbar'
import Hero from '../components/Hero'
import  CardSection from '../components/card'
import SpecialOffers from '../components/Speacialoffers'
import Carousel from '../components/Carosel'
import ChooseUs from '../components/Why'
import Footer from '../../../components/Footer'



const Home = () => {
  return (
    <div>
      <Header/>
      <Navbar/>
      <Hero/>
      <CardSection/>
      <SpecialOffers/>
      <Carousel/>
      <ChooseUs/>
      <Footer/>
    </div>
  )
}

export default Home
