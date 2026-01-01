// import React, { useState, useEffect } from 'react'
// import { Button } from './ui/button'
// import { Menu, X } from 'lucide-react'
// import { content } from '../data/content'

// const Navbar: React.FC = () => {
//   const [isOpen, setIsOpen] = useState(false)
//   const [isScrolled, setIsScrolled] = useState(false)

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 10)
//     }
//     window.addEventListener('scroll', handleScroll)
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [])

//   return (
//     <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${
//       isScrolled 
//         ? 'bg-background/95 backdrop-blur-md border-b shadow-sm' 
//         : 'bg-background/80 backdrop-blur-sm border-b'
//     }`}>
//       <div className="container mx-auto px-4 md:px-8">
//         <div className="flex h-16 items-center justify-between">
//           {/* Logo */}
//           <div className="flex items-center">
//             <a href="#home" className="text-xl font-bold text-primary flex items-center gap-2">
//               <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
//                 <span className="text-primary font-bold">AI</span>
//               </div>
//               {content.navbar.logo}
//             </a>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-8">
//             {content.navbar.links.map((link) => (
//               <a
//                 key={link.label}
//                 href={link.href}
//                 className="text-sm font-medium hover:text-primary transition-colors hover:scale-105"
//               >
//                 {link.label}
//               </a>
//             ))}
//             <Button className="animate-pulse hover:animate-none">
//               {content.navbar.cta}
//             </Button>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden p-2"
//             onClick={() => setIsOpen(!isOpen)}
//             aria-label="Toggle menu"
//           >
//             {isOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {isOpen && (
//           <div className="md:hidden py-4 border-t animate-slide-up">
//             <div className="flex flex-col space-y-3">
//               {content.navbar.links.map((link) => (
//                 <a
//                   key={link.label}
//                   href={link.href}
//                   className="text-base font-medium hover:text-primary transition-colors py-2 px-4 rounded-lg hover:bg-muted"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   {link.label}
//                 </a>
//               ))}
//               <div className="pt-4">
//                 <Button 
//                   className="w-full" 
//                   onClick={() => setIsOpen(false)}
//                 >
//                   {content.navbar.cta}
//                 </Button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </nav>
//   )
// }

// export default Navbar

import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Menu, X } from 'lucide-react'
import { ThemeToggle } from "./mode-toggle"
import { content } from '../data/content'
import { Sun, Moon } from "lucide-react"

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${
      isScrolled 
        ? 'bg-background/95 backdrop-blur-md border-b shadow-sm' 
        : 'bg-background/80 backdrop-blur-sm border-b'
    }`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#home" className="text-xl font-bold text-primary flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold">SP</span>
              </div>
             
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {content.navbar.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium hover:text-primary transition-colors hover:scale-105"
              >
                {link.label}
              </a>
            ))}
            
            {/* Theme Toggle */}
            <ThemeToggle />
            
            <Button className="animate-pulse hover:animate-none">
              {content.navbar.cta}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-4 md:hidden">
            {/* Theme Toggle for Mobile */}
            <ThemeToggle />
            
            <button
              className="p-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t animate-slide-up">
            <div className="flex flex-col space-y-3">
              {content.navbar.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-base font-medium hover:text-primary transition-colors py-2 px-4 rounded-lg hover:bg-muted"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              
              {/* Theme selector in mobile menu */}
              <div className="py-2 px-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Theme</span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => {
                        const root = document.documentElement
                        root.classList.remove('dark')
                        root.classList.add('light')
                        localStorage.setItem('theme', 'light')
                        setIsOpen(false)
                      }}
                      className="p-2 rounded hover:bg-muted"
                      aria-label="Light mode"
                    >
                      <Sun className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => {
                        const root = document.documentElement
                        root.classList.remove('light')
                        root.classList.add('dark')
                        localStorage.setItem('theme', 'dark')
                        setIsOpen(false)
                      }}
                      className="p-2 rounded hover:bg-muted"
                      aria-label="Dark mode"
                    >
                      <Moon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="pt-4">
                <Button 
                  className="w-full" 
                  onClick={() => setIsOpen(false)}
                >
                  {content.navbar.cta}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar