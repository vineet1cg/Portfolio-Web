import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Construction } from 'lucide-react'
import Header from './components/Header'
import Footer from './components/Footer'
import NavigationMenu from './components/NavigationMenu'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'

// Under Construction Component
const UnderConstruction = ({ title }) => (
    <main className="flex-1 max-w-5xl mx-auto w-full px-4 md:px-8 py-16 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-ctp-crust rounded-full flex items-center justify-center mb-6 border-4 border-ctp-yellow text-ctp-yellow shadow-[0_0_30px_rgba(249,226,175,0.2)]">
            <Construction size={40} />
        </div>
        <h1 className="text-4xl font-bold font-mono text-ctp-text mb-4 tracking-tight">{title}</h1>
        <p className="text-ctp-surface2 max-w-md mx-auto leading-relaxed">
            This section is currently under construction. I'm working hard to bring you some awesome content here soon!
        </p>
        <div className="mt-8 flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-ctp-red animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-3 h-3 rounded-full bg-ctp-yellow animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-3 h-3 rounded-full bg-ctp-green animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
    </main>
);

const Posts = () => <UnderConstruction title="Posts" />
const Pics = () => <UnderConstruction title="Photography" />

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
