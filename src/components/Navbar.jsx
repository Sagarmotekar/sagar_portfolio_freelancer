import { useState } from 'react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => {
    setIsOpen(false)
  }

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:py-5">

        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="text-xl font-bold tracking-tight transition duration-300 hover:text-zinc-300"
        >
          SAGAR<span className="text-zinc-500">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">

          <a
            href="#work"
            className="relative text-sm text-zinc-400 transition duration-300 hover:text-white"
          >
            Work
          </a>

          <a
            href="#services"
            className="relative text-sm text-zinc-400 transition duration-300 hover:text-white"
          >
            Services
          </a>

          <a
            href="#about"
            className="relative text-sm text-zinc-400 transition duration-300 hover:text-white"
          >
            About
          </a>

          <a
            href="#contact"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-200 hover:shadow-lg"
          >
            Let's Talk ↗
          </a>

        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-lg text-zinc-300 transition duration-300 hover:border-white/30 hover:text-white md:hidden"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? '✕' : '☰'}
        </button>

      </nav>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-zinc-950 transition-all duration-300 md:hidden ${
          isOpen
            ? 'max-h-96 opacity-100'
            : 'max-h-0 border-t-0 opacity-0'
        }`}
      >

        <div className="flex flex-col gap-1 px-6 py-5">

          <a
            href="#work"
            onClick={closeMenu}
            className="rounded-xl px-4 py-3 text-zinc-400 transition duration-300 hover:bg-white/5 hover:text-white"
          >
            Work
          </a>

          <a
            href="#services"
            onClick={closeMenu}
            className="rounded-xl px-4 py-3 text-zinc-400 transition duration-300 hover:bg-white/5 hover:text-white"
          >
            Services
          </a>

          <a
            href="#about"
            onClick={closeMenu}
            className="rounded-xl px-4 py-3 text-zinc-400 transition duration-300 hover:bg-white/5 hover:text-white"
          >
            About
          </a>

          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-2 rounded-xl bg-white px-4 py-3 text-center font-medium text-zinc-950 transition duration-300 hover:bg-zinc-200"
          >
            Let's Talk ↗
          </a>

        </div>

      </div>

    </header>
  )
}

export default Navbar