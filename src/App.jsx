import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import NavigationMenu from './components/NavigationMenu'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'

// Placeholder Pages
const Posts = () => <main className="flex-1 max-w-5xl mx-auto w-full px-4 md:px-8 py-8 animate-in fade-in duration-500"><h1 className="text-4xl font-bold font-mono text-ctp-text tracking-tight">Posts Placeholder</h1></main>
const Pics = () => <main className="flex-1 max-w-5xl mx-auto w-full px-4 md:px-8 py-8 animate-in fade-in duration-500"><h1 className="text-4xl font-bold font-mono text-ctp-text tracking-tight">Pics Placeholder</h1></main>

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <Router>
      <div className="min-h-screen flex flex-col items-center">
        <Header onOpenMenu={() => setIsMenuOpen(true)} />
        <NavigationMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/pics" element={<Pics />} />
          <Route path="*" element={<Home />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  )
}

export default App
