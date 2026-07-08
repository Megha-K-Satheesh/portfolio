import { Toaster } from 'react-hot-toast'
import './App.css'
import Background from './components/Background'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import About from './components/about/About'
import Contact from './components/contact/Contact'
import Experience from './components/experience/Experience'
import Hero from './components/hero/Hero'
import Projects from './components/projects/Projects'
import AIChat from './components/ai-chat/AIChat'



function App() {
  
  return (
    <>
     <Background/>
     <Navbar/>
     <Hero/>
     <About/>
     <Projects/>
     <Experience/>
     <Contact/>
     <Footer/>
     <AIChat/>
<Toaster position="top-center" />
    </>
  )
}

export default App
