import React from 'react'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Skills from './components/Skills'
import Work from './components/Work'

const App = () => (
  <>
    <Navbar />
    <main>
      <Home />
      <Work />
      <Experience />
      <Skills />
      <Contact />
    </main>
    <Footer />
  </>
)

export default App
