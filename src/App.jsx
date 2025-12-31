import React from 'react'
import Navbar from './components/Navbar'
import Section from './components/Section'
import About from './components/About'
import Works from './components/Works'
import Services from './components/Services'
import Contact from './components/Contact'


const App = () => {
  return (
    <div className='mb-10'>
    <Navbar/>
     <Section/>
     <About/>
     <Works/>
     <Services/>
     <Contact/>
    </div>
  )
}

export default App