import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Persons from '../components/Persons'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Persons />
      <CTA />
      <Footer />
    </>
  )
}

export default Home